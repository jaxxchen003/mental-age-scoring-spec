import test from "node:test";
import assert from "node:assert/strict";
import {
  classifyArchetype,
  computeMentalAge,
  normalizeAxisScore,
} from "../src/scoring.mjs";
import { decodeResultHash, encodeResultHash } from "../src/hash-codec.mjs";

test("computeMentalAge matches published open formula", () => {
  // Midpoint mean (36) stays 36
  assert.equal(computeMentalAge([36, 36, 36, 36]), 36);
  // Worked example: anchors averaging 45 -> 36 + (45 - 36) * 1.12 = 46.08 -> 46
  assert.equal(computeMentalAge([45, 45, 45, 45]), 46);
  // Extreme low clamps to 15 (17 -> 36 + (17 - 36) * 1.12 = 14.72 -> 15)
  assert.equal(computeMentalAge([17, 17, 17]), 15);
  // Extreme high clamps to 68 (61 -> 36 + (61 - 36) * 1.12 = 64)
  assert.equal(computeMentalAge([61, 61, 61]), 64);
});

test("normalizeAxisScore maps 17..61 linearly onto 0..100", () => {
  assert.equal(normalizeAxisScore(17), 0);
  assert.equal(normalizeAxisScore(39), 50);
  assert.equal(normalizeAxisScore(61), 100);
});

test("classifyArchetype maps bands cleanly", () => {
  assert.equal(classifyArchetype(23).name, "Restless Catalyst");
  assert.equal(classifyArchetype(36).name, "Grounded Navigator");
  assert.equal(classifyArchetype(62).name, "Quiet Sage");
});

test("encodeResultHash & decodeResultHash round-trip cleanly", () => {
  const hash = encodeResultHash({
    mentalAge: 36,
    realAge: 28,
    mode: 12,
    axes: [73, 53, 64, 81, 42],
  });
  assert.equal(hash, "#r=36.28.12.73-53-64-81-42");

  const fromFullUrl = decodeResultHash(`https://mentalagehub.com/${hash}`);
  assert.deepEqual(fromFullUrl, {
    mentalAge: 36,
    realAge: 28,
    mode: 12,
    axes: [73, 53, 64, 81, 42],
  });
});

test("decodeResultHash rejects invalid or out-of-range payloads", () => {
  assert.equal(decodeResultHash("#r=99.28.12.73-53-64-81-42"), null);
  assert.equal(decodeResultHash("#r=36.28.15.73-53-64-81-42"), null);
  assert.equal(decodeResultHash("not-a-hash"), null);
});
