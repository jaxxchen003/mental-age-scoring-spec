/**
 * Stateless #r= URL fragment codec for privacy-first result sharing & friend comparison.
 * Format: #r=<mentalAge>.<realAgeOr0>.<mode12or24>.<ax1>-<ax2>-<ax3>-<ax4>-<ax5>
 * Example: #r=36.28.12.73-53-64-81-42
 *
 * Because URL fragments (#...) are never transmitted in HTTP requests (RFC 3986),
 * profiles can be shared and compared side-by-side in https://mentalagehub.com/mental-age-calculator
 * with zero server-side storage.
 */

import { AGE_MAX, AGE_MIN, clamp } from "./scoring.mjs";

const HASH_PATTERN =
  /^#?r=(\d{2})\.(\d{1,3})\.(12|24)\.(\d{1,3})-(\d{1,3})-(\d{1,3})-(\d{1,3})-(\d{1,3})$/;

/**
 * Encode a quiz result into a compact #r= URL hash string.
 */
export function encodeResultHash({ mentalAge, realAge = null, mode = 12, axes }) {
  if (!Array.isArray(axes) || axes.length !== 5) {
    throw new RangeError("axes must be an array of 5 numbers (0..100)");
  }
  const ma = clamp(Math.round(mentalAge), AGE_MIN, AGE_MAX);
  const ra =
    realAge !== null && realAge !== undefined && Number(realAge) > 0
      ? clamp(Math.round(Number(realAge)), 1, 120)
      : 0;
  const qMode = Number(mode) === 24 ? 24 : 12;
  const ax = axes.map((n) => clamp(Math.round(Number(n)), 0, 100));
  return `#r=${ma}.${ra}.${qMode}.${ax.join("-")}`;
}

/**
 * Decode a #r= fragment (or full URL containing #r=...) into a structured result object.
 * Returns null for malformed or out-of-range inputs.
 */
export function decodeResultHash(input) {
  if (typeof input !== "string" || !input.trim()) return null;
  const trimmed = input.trim();
  const hashIdx = trimmed.indexOf("#r=");
  const candidate = hashIdx >= 0 ? trimmed.slice(hashIdx) : trimmed;
  const match = HASH_PATTERN.exec(candidate);
  if (!match) return null;

  const mentalAge = Number(match[1]);
  if (mentalAge < AGE_MIN || mentalAge > AGE_MAX) return null;

  const rawRealAge = Number(match[2]);
  if (rawRealAge > 120) return null;

  const realAge = rawRealAge > 0 ? rawRealAge : null;
  const mode = Number(match[3]);
  const axes = match.slice(4, 9).map((n) => clamp(Number(n), 0, 100));

  return { mentalAge, realAge, mode, axes };
}
