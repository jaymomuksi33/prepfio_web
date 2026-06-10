'use strict';

/**
 * Distributed cache handler for Next.js `"use cache"` (cacheComponents) running
 * on multi-instance Firebase App Hosting / Cloud Run.
 *
 * THE BUG IT FIXES
 * Next's built-in cache handler keeps both the cached values AND the tag-
 * invalidation state in each process's memory. With more than one instance
 * (App Hosting scales to `maxInstances`), `revalidateTag('posts')` only reaches
 * the one instance that handled the revalidation webhook — every other instance
 * keeps serving the stale value until its own `cacheLife` TTL lapses. That is
 * the "deleted blog posts flap in and out of the index" symptom.
 *   See /var/www/docs/nextjs-firebase-cache-invalidation.md for the full writeup.
 *
 * THE STRATEGY  (Next's documented "Distributed Tag Coordination")
 * Cached *values* stay in this instance's memory — that part is fine, it's just
 * normal per-instance ISR; each instance re-rendering its own copy is expected.
 * What must be shared is *when each tag was last revalidated*. Those timestamps
 * live in Redis:
 *   - `updateTags()`  (fires on revalidateTag/revalidatePath) writes now() to Redis.
 *   - `refreshTags()` (fires before every request) pulls the latest timestamps.
 *   - `get()`         treats an entry as stale if any of its tags — or the
 *                     request's path soft-tags — was revalidated after the entry
 *                     was built. So all instances invalidate together.
 * Redis only ever holds tiny `tag -> epoch-ms` strings, never page HTML, so the
 * Redis footprint and blast radius stay small.
 *
 * FAIL-SAFE
 * Every Redis call is guarded. If `REDIS_URL` is unset, or Redis is unreachable,
 * the handler silently degrades to a plain in-memory cache — identical to Next's
 * built-in single-instance behaviour — and never throws into the render path.
 * `updateTags()` always updates the local mirror first, so the instance that
 * receives a revalidation still invalidates itself even when Redis is down.
 *
 * Authored as CommonJS (not TS): Next `require.resolve`s this file and loads it
 * at runtime, outside the typed `src/` build. JSDoc documents the shapes; the
 * logic is covered by the cross-instance E2E in the commit that added it.
 *
 * @typedef {Object} StoredEntry
 * @property {Buffer}   buffer      Buffered render output, replayed as a fresh stream per get.
 * @property {string[]} tags        Explicit cache tags (cacheTag(...)).
 * @property {number}   stale        Client-side staleness window (seconds).
 * @property {number}   timestamp    Build time (epoch ms).
 * @property {number}   expire       Max usable lifetime (seconds).
 * @property {number}   revalidate   Time until revalidation (seconds).
 */

const REDIS_URL = process.env.REDIS_URL;
const TAG_SET_KEY = 'next:revalidated-tags';
const TAG_KEY_PREFIX = 'next:tag:';
// Invalidation markers self-expire well past any entry's lifetime so the set
// can't accumulate forever; refreshTags simply skips markers Redis has dropped.
const TAG_TTL_SECONDS = 60 * 60 * 24 * 8; // 8 days
// Bound the in-memory value cache so a long-lived instance can't grow unbounded.
const MAX_ENTRIES = Number(process.env.CACHE_HANDLER_MAX_ENTRIES || 1000);

/** @type {Map<string, StoredEntry>} */
const store = new Map();
/** In-flight set() gates so a concurrent get() waits rather than missing. @type {Map<string, Promise<void>>} */
const pendingSets = new Map();
/** Local mirror of `tag -> last-revalidated epoch ms`, synced from Redis. @type {Map<string, number>} */
const tagTimestamps = new Map();

// ── Redis: lazy, self-healing, never fatal ──────────────────────────────────
/** @type {import('redis').RedisClientType | null} */
let client = null;
let ready = false;

function redis() {
  if (!REDIS_URL) {
    return null;
  }
  if (client) {
    return client;
  }
  try {
    const { createClient } = require('redis');
    client = createClient({
      url: REDIS_URL,
      socket: { reconnectStrategy: (retries) => Math.min(retries * 200, 5000) },
    });
    // Swallow connection errors — a down cache must never crash a render.
    client.on('error', () => {
      ready = false;
    });
    client.on('ready', () => {
      ready = true;
    });
    client.connect().catch(() => {
      ready = false;
    });
  } catch {
    client = null;
  }
  return client;
}

// Warm the connection at module load when configured.
redis();

/**
 * Resolve once the client can accept commands, or give up after `timeoutMs`.
 *
 * `connect()` is fired at module load but is async — `ready` only flips true
 * after the TLS handshake fires the `'ready'` event. On a scale-to-zero,
 * CPU-throttled instance (gen1), a revalidation webhook can land on a cold
 * instance whose handshake hasn't completed, or a warm-but-idle instance whose
 * socket was dropped and not yet reconnected. A bare `if (!ready) return` then
 * silently skips the Redis write — the cross-instance invalidation never
 * propagates. Awaiting here lets the (re)connect finish *inside the request*,
 * where CPU is actually allocated on a throttled instance, so the write lands.
 *
 * Bounded so a genuinely-down Redis still fails open within `timeoutMs` instead
 * of hanging the caller. Used only on the write path (updateTags), never on the
 * per-request read path — see refreshTags for why.
 * @param {number} [timeoutMs]
 * @returns {Promise<boolean>} true if ready within the budget.
 */
function ensureReady(timeoutMs = 2000) {
  const c = redis();
  if (!c) {
    return Promise.resolve(false); // REDIS_URL unset — in-memory-only mode.
  }
  if (ready) {
    return Promise.resolve(true);
  }
  // Kick a reconnect only when the socket is fully closed (idle-dropped);
  // calling connect() mid-handshake throws, so let that case just await 'ready'.
  if (!c.isOpen) {
    c.connect().catch(() => {
      ready = false;
    });
  }
  return new Promise((resolve) => {
    let settled = false;
    const finish = (value) => {
      if (settled) {
        return;
      }
      settled = true;
      clearTimeout(timer);
      c.removeListener('ready', onReady);
      resolve(value);
    };
    const onReady = () => finish(true);
    const timer = setTimeout(() => finish(ready), timeoutMs);
    c.once('ready', onReady);
    // 'ready' may have fired between the check above and attaching the listener.
    if (ready) {
      finish(true);
    }
  });
}

/** True if any of `tags` was revalidated strictly after `since`. */
function staleByTags(tags, since) {
  for (const tag of tags) {
    const ts = tagTimestamps.get(tag);
    if (ts !== undefined && ts > since) {
      return true;
    }
  }
  return false;
}

module.exports = {
  /**
   * @param {string} cacheKey
   * @param {string[]} softTags  Implicit path tags (drive revalidatePath).
   */
  async get(cacheKey, softTags) {
    const pending = pendingSets.get(cacheKey);
    if (pending) {
      try {
        await pending;
      } catch {
        /* fall through to a normal lookup */
      }
    }

    const entry = store.get(cacheKey);
    if (!entry) {
      return undefined;
    }

    // Hard, time-based expiry.
    if (Date.now() > entry.timestamp + entry.revalidate * 1000) {
      store.delete(cacheKey);
      return undefined;
    }

    // Tag / path invalidation — coordinated across instances via the Redis mirror.
    // Checked authoritatively here for both explicit and soft tags so behaviour
    // doesn't depend on the framework's getExpiration comparison semantics.
    if (staleByTags(entry.tags, entry.timestamp) || staleByTags(softTags || [], entry.timestamp)) {
      store.delete(cacheKey);
      return undefined;
    }

    return {
      value: new ReadableStream({
        start(controller) {
          controller.enqueue(entry.buffer);
          controller.close();
        },
      }),
      tags: entry.tags,
      stale: entry.stale,
      timestamp: entry.timestamp,
      expire: entry.expire,
      revalidate: entry.revalidate,
    };
  },

  /**
   * @param {string} cacheKey
   * @param {Promise<{ value: ReadableStream<Uint8Array>, tags: string[], stale: number, timestamp: number, expire: number, revalidate: number }>} pendingEntry
   */
  async set(cacheKey, pendingEntry) {
    let release = () => {};
    pendingSets.set(
      cacheKey,
      new Promise((resolve) => {
        release = resolve;
      }),
    );

    try {
      const entry = await pendingEntry;

      // Buffer the stream so it can be replayed on every subsequent get().
      const reader = entry.value.getReader();
      /** @type {Buffer[]} */
      const chunks = [];
      try {
        for (;;) {
          const { done, value } = await reader.read();
          if (done) {
            break;
          }
          chunks.push(Buffer.from(value));
        }
      } finally {
        reader.releaseLock();
      }

      store.set(cacheKey, {
        buffer: Buffer.concat(chunks),
        tags: entry.tags || [],
        stale: entry.stale,
        timestamp: entry.timestamp,
        expire: entry.expire,
        revalidate: entry.revalidate,
      });

      // Insertion-order eviction — cheap bound on memory; hot keys get re-set.
      if (store.size > MAX_ENTRIES) {
        const oldest = store.keys().next().value;
        if (oldest !== undefined) {
          store.delete(oldest);
        }
      }
    } catch {
      // Generation errored mid-stream: drop any partial entry so we never serve
      // a truncated page; the next request re-renders.
      store.delete(cacheKey);
    } finally {
      release();
      pendingSets.delete(cacheKey);
    }
  },

  /**
   * Pull the latest tag-invalidation timestamps from Redis before each request.
   *
   * Deliberately NON-blocking on readiness (unlike updateTags): this runs on
   * every request, so awaiting a not-yet-ready connection would add latency to
   * the render path — and when Redis is down, to *every* request. Reads are
   * served by warm instances whose connection is already ready; a cold
   * instance's first read self-heals on the next request, and the short
   * cacheLife TTL caps staleness in the meantime. Correctness of cross-instance
   * invalidation depends on the *write* (updateTags) landing, which is the path
   * that awaits.
   */
  async refreshTags() {
    const c = redis();
    if (!c || !ready) {
      return; // in-memory-only mode
    }
    try {
      const tags = await c.sMembers(TAG_SET_KEY);
      if (!tags || tags.length === 0) {
        return;
      }
      const values = await c.mGet(tags.map((t) => TAG_KEY_PREFIX + t));
      for (let i = 0; i < tags.length; i++) {
        const ts = Number(values[i]);
        if (!Number.isNaN(ts)) {
          tagTimestamps.set(tags[i], ts);
        }
      }
    } catch {
      // Keep last-known local state; never throw into the request path.
    }
  },

  /**
   * Return the most recent revalidation timestamp across `tags` so the framework
   * can detect tag staleness too. get() also checks this authoritatively, so the
   * two mechanisms agree.
   * @param {string[]} tags
   */
  async getExpiration(tags) {
    let max = 0;
    for (const tag of tags) {
      const ts = tagTimestamps.get(tag);
      if (ts !== undefined && ts > max) {
        max = ts;
      }
    }
    return max;
  },

  /**
   * Record a revalidation for `tags` — locally (instant for this instance) and
   * in Redis (so other instances pick it up on their next refreshTags()).
   * @param {string[]} tags
   * @param {{ expire?: number }} [_durations]
   */
  async updateTags(tags, _durations) {
    const now = Date.now();
    for (const tag of tags) {
      tagTimestamps.set(tag, now);
    }

    const c = redis();
    // Await connection readiness (bounded) so a cold / idle-dropped instance
    // still writes — the local mirror above is already updated regardless.
    if (!c || !(await ensureReady())) {
      return; // in-memory-only mode — local mirror already updated
    }
    try {
      const pipeline = c.multi();
      for (const tag of tags) {
        pipeline.set(TAG_KEY_PREFIX + tag, String(now), { EX: TAG_TTL_SECONDS });
        pipeline.sAdd(TAG_SET_KEY, tag);
      }
      pipeline.expire(TAG_SET_KEY, TAG_TTL_SECONDS);
      await pipeline.exec();
    } catch {
      // Local mirror is already updated; other instances converge once Redis recovers.
    }
  },
};
