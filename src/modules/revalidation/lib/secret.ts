import crypto from 'node:crypto';

/**
 * Constant-time comparison for shared secrets and signatures.
 *
 * `a !== b` returns the moment two bytes differ, so how long the rejection took
 * tells the caller how much of the secret they guessed correctly. Repeat that
 * across a few thousand requests and the secret is recoverable a character at a
 * time, without ever seeing a success.
 *
 * This lives in its own module because both routes that authenticate a caller
 * need it and they had drifted: the Statamic webhook handler compared its HMAC
 * with `crypto.timingSafeEqual` while /api/revalidate compared its secret with
 * `!==`. Two answers to one question in one codebase means one of them is
 * wrong; the correct one is now the only one available.
 *
 * Note what this does NOT do: `timingSafeEqual` throws on unequal lengths, so
 * the length check has to happen first and therefore leaks the secret's length.
 * That is inherent to the primitive, is what every implementation of this does,
 * and is not worth defending — the length of a 40-character random token tells
 * an attacker nothing they can use.
 *
 * @param provided  The value supplied by the caller. `null` is a miss, not an error.
 * @param expected  The value from configuration.
 */
export function secretMatches(provided: string | null | undefined, expected: string): boolean {
  if (provided === undefined || provided === null) return false;

  // An empty expected secret must never match. Configuration is validated at
  // boot by env.ts, but a guard that authenticates everyone when misconfigured
  // is the exact failure this codebase refuses to ship.
  if (expected === '') return false;

  const providedBytes = Buffer.from(provided, 'utf8');
  const expectedBytes = Buffer.from(expected, 'utf8');

  if (providedBytes.length !== expectedBytes.length) return false;

  return crypto.timingSafeEqual(providedBytes, expectedBytes);
}
