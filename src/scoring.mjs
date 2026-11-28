/**
 * Open 5-axis behavioral mental age scoring reference implementation.
 * Live interactive implementation: https://mentalagehub.com/
 *
 * Disclaimer: Built strictly for entertainment and personal self-reflection,
 * not clinical assessment, medical advice, or IQ measurement.
 */

export const AXES = Object.freeze([
  "steadiness",
  "playfulness",
  "foresight",
  "social",
  "risk",
]);

export const ANCHOR_MIN = 17;
export const ANCHOR_MAX = 61;
export const MIDPOINT = 36;
export const STRETCH_FACTOR = 1.12;
export const AGE_MIN = 15;
export const AGE_MAX = 68;

export const ARCHETYPES = Object.freeze([
  { min: 15, max: 19, band: "Band 15-19", name: "Spontaneous Explorer" },
  { min: 20, max: 29, band: "Band 20-29", name: "Restless Catalyst" },
  { min: 30, max: 39, band: "Band 30-39", name: "Grounded Navigator" },
  { min: 40, max: 49, band: "Band 40-49", name: "Calm Strategist" },
  { min: 50, max: 59, band: "Band 50-59", name: "Seasoned Anchor" },
  { min: 60, max: 68, band: "Band 60-68", name: "Quiet Sage" },
]);

/**
 * Clamp a numeric value into [min, max].
 */
export function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

/**
 * Compute final mental age from an array of scenario choice age anchors (17..61).
 * Formula: clamp(round(36 + (mean - 36) * 1.12), 15, 68)
 */
export function computeMentalAge(anchors) {
  if (!Array.isArray(anchors) || anchors.length === 0) {
    throw new RangeError("anchors must be a non-empty array of numbers");
  }
  const sum = anchors.reduce((acc, v) => {
    if (typeof v !== "number" || Number.isNaN(v)) {
      throw new TypeError("every anchor must be a valid number");
    }
    return acc + clamp(v, ANCHOR_MIN, ANCHOR_MAX);
  }, 0);
  const mean = sum / anchors.length;
  const stretched = Math.round(MIDPOINT + (mean - MIDPOINT) * STRETCH_FACTOR);
  return clamp(stretched, AGE_MIN, AGE_MAX);
}

/**
 * Normalize an axis anchor mean (17..61) into a 0..100 display score.
 */
export function normalizeAxisScore(anchorMean) {
  const clamped = clamp(anchorMean, ANCHOR_MIN, ANCHOR_MAX);
  return Math.round(((clamped - ANCHOR_MIN) / (ANCHOR_MAX - ANCHOR_MIN)) * 100);
}

/**
 * Map a computed mental age (15..68) to its descriptive band and archetype.
 */
export function classifyArchetype(mentalAge) {
  const clamped = clamp(Math.round(mentalAge), AGE_MIN, AGE_MAX);
  return (
    ARCHETYPES.find((tier) => clamped >= tier.min && clamped <= tier.max) ||
    ARCHETYPES[2]
  );
}
