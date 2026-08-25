import { describe, expect, it } from 'vitest';
import { secretMatches } from '../secret';

const SECRET = 'a-forty-character-shared-secret-value-xy';

describe('secretMatches', () => {
  it('accepts the exact value', () => {
    expect(secretMatches(SECRET, SECRET)).toBe(true);
  });

  it('rejects a different value of the same length', () => {
    const sameLength = 'b'.repeat(SECRET.length);

    expect(sameLength).toHaveLength(SECRET.length);
    expect(secretMatches(sameLength, SECRET)).toBe(false);
  });

  it('rejects a prefix', () => {
    expect(secretMatches(SECRET.slice(0, -1), SECRET)).toBe(false);
  });

  it('rejects a value that merely starts with the secret', () => {
    expect(secretMatches(SECRET + 'extra', SECRET)).toBe(false);
  });

  it('rejects a missing value rather than throwing', () => {
    expect(secretMatches(null, SECRET)).toBe(false);
    expect(secretMatches(undefined, SECRET)).toBe(false);
    expect(secretMatches('', SECRET)).toBe(false);
  });

  /**
   * The fail-open case. If configuration is ever empty, an implementation that
   * only compared the two values would authenticate a caller who also sent
   * nothing — turning a missing env var into an open endpoint.
   */
  it('refuses everything when the expected secret is empty', () => {
    expect(secretMatches('', '')).toBe(false);
    expect(secretMatches('anything', '')).toBe(false);
  });

  /**
   * `crypto.timingSafeEqual` throws a RangeError on unequal-length buffers, so
   * a caller-controlled length must be handled before it is reached. A throw
   * here would surface as a 500 on a wrong password — and, on a route without a
   * try/catch, as an unhandled rejection.
   */
  it('does not throw on wildly mismatched lengths', () => {
    expect(() => secretMatches('x', SECRET)).not.toThrow();
    expect(() => secretMatches('x'.repeat(10_000), SECRET)).not.toThrow();
    expect(secretMatches('x'.repeat(10_000), SECRET)).toBe(false);
  });

  it('compares bytes, not code units, for multi-byte input', () => {
    // 'é' is two bytes in UTF-8 but one JS code unit. A length check done on
    // `String.length` rather than byte length would let these reach
    // timingSafeEqual with different buffer sizes and throw.
    expect(() => secretMatches('é'.repeat(20), SECRET)).not.toThrow();
    expect(secretMatches('é'.repeat(20), SECRET)).toBe(false);
  });
});
