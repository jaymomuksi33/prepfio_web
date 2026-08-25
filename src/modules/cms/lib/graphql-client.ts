import { ENV, STATAMIC_SERVER } from '@/modules/core/lib/env';

const STATAMIC_BASE = STATAMIC_SERVER;
const STATAMIC_API_TOKEN = ENV.STATAMIC_API_TOKEN;
const STATAMIC_GRAPHQL_AUTH_TOKEN = ENV.STATAMIC_GRAPHQL_AUTH_TOKEN;

const GRAPHQL_ENDPOINT = STATAMIC_BASE ? `${STATAMIC_BASE}/graphql` : '';

const MAX_RETRIES = 5;
const BASE_RETRY_DELAY_MS = 2_000;

interface GraphQLErrorShape {
  readonly message: string;
  readonly locations?: ReadonlyArray<{ line: number; column: number }>;
  readonly path?: ReadonlyArray<string | number>;
  readonly extensions?: Record<string, unknown>;
}

interface GraphQLResponse<TData> {
  readonly data?: TData;
  readonly errors?: ReadonlyArray<GraphQLErrorShape>;
}

/** Runtime guard for a single GraphQL error entry (only `message` is required). */
function isGraphQLErrorShape(value: unknown): value is GraphQLErrorShape {
  return (
    typeof value === 'object' &&
    value !== null &&
    'message' in value &&
    typeof value.message === 'string'
  );
}


export class GraphQLRequestError extends Error {
  constructor(
    message: string,
    readonly errors: ReadonlyArray<GraphQLErrorShape>,
    readonly query: string,
    readonly variables: unknown,
  ) {
    super(message);
    this.name = 'GraphQLRequestError';
  }
}

async function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Execute a GraphQL query string against Statamic.
 *
 * Caching lives at the api-client level via the `'use cache'` directive
 * (Next.js 16 Cache Components). This function performs an uncached fetch;
 * callers wrap their invocation in a `'use cache'` function with
 * `cacheTag(...)` and `cacheLife(...)`, and the entire result is cached
 * by Next at the function boundary.
 *
 * Throws if any of STATAMIC_BASE / STATAMIC_API_TOKEN /
 * STATAMIC_GRAPHQL_AUTH_TOKEN are missing. The CP is the single source of
 * truth — there is no mock fallback, so a misconfigured environment fails
 * loudly here rather than serving stale placeholder copy.
 */
export async function executeGraphQLQuery<TResult, TVariables = Record<string, unknown>>(
  query: string,
  variables?: TVariables,
): Promise<TResult> {
  // All three, not two. The bearer token became a separate credential on
  // 2026-08-25; omitting it here would send `Bearer undefined` and read, from
  // the outside, as the CMS rejecting us rather than as this deploy being
  // misconfigured.
  if (!STATAMIC_BASE || !STATAMIC_API_TOKEN || !STATAMIC_GRAPHQL_AUTH_TOKEN) {
    throw new Error(
      'Missing STATAMIC_BASE, STATAMIC_API_TOKEN or STATAMIC_GRAPHQL_AUTH_TOKEN. Set them in .env.local — the app reads all content live from the Statamic CP.',
    );
  }

  let lastError: unknown = null;

  for (let attempt = 0; attempt <= MAX_RETRIES; attempt++) {
    try {
      const response = await fetch(GRAPHQL_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          // Two headers, deliberately, and they are not redundant.
          //
          // The Bearer token is Statamic 6's native GraphQL auth. Its check
          // (Statamic\GraphQL\Middleware\HandleAuthentication) FAILS OPEN: when
          // the configured token is falsy it calls $next() instead of
          // rejecting, so one unset STATAMIC_GRAPHQL_AUTH_TOKEN on the CMS
          // would publish every field of every allowed collection with nothing
          // to say so.
          //
          // X-API-Key is checked by the CMS's own ApiKeyAuth, which fails
          // CLOSED on missing configuration and compares with hash_equals. It
          // is the guard that still holds in that situation.
          //
          // These are now DIFFERENT values, from different Secret Manager
          // entries. While they were the same token the second header was
          // decorative — one leak handed over both.
          Authorization: `Bearer ${STATAMIC_GRAPHQL_AUTH_TOKEN}`,
          'X-API-Key': STATAMIC_API_TOKEN,
        },
        body: JSON.stringify({ query, variables: variables ?? {} }),
        cache: 'no-store',
      });

      if (!response.ok) {
        const body = await response.text().catch(() => '');
        throw new Error(`HTTP ${response.status}: ${body.slice(0, 200)}`);
      }

      const payload: unknown = await response.json();

      // Validate the envelope at the I/O boundary. `data` is trusted as TResult
      // (the caller's TypedDocumentNode contract); the structure around it —
      // object shape and a well-formed `errors` array — is checked at runtime so
      // a non-GraphQL response (HTML error page, null) throws instead of slipping
      // through as garbage. `TResult` here is the function's own type parameter,
      // not a generic introduced to launder `unknown`.
      const isEnvelope = (value: unknown): value is GraphQLResponse<TResult> => {
        if (typeof value !== 'object' || value === null) {
          return false;
        }
        if ('errors' in value && value.errors !== undefined) {
          return Array.isArray(value.errors) && value.errors.every(isGraphQLErrorShape);
        }
        return true;
      };

      if (!isEnvelope(payload)) {
        throw new Error(
          `Malformed GraphQL response from ${GRAPHQL_ENDPOINT}: not a { data, errors } envelope.`,
        );
      }

      if (payload.errors && payload.errors.length > 0) {
        throw new GraphQLRequestError(
          payload.errors.map((e) => e.message).join('; '),
          payload.errors,
          query,
          variables,
        );
      }

      if (!payload.data) {
        throw new Error('GraphQL response had no data and no errors.');
      }

      return payload.data;
    } catch (error) {
      lastError = error;

      if (error instanceof GraphQLRequestError) {
        throw error;
      }

      if (attempt < MAX_RETRIES) {
        const exp = BASE_RETRY_DELAY_MS * Math.pow(2, attempt);
        const jittered = Math.floor(Math.random() * exp) + BASE_RETRY_DELAY_MS;
        await delay(jittered);
      }
    }
  }

  throw lastError instanceof Error
    ? lastError
    : new Error('GraphQL request failed after retries.');
}
