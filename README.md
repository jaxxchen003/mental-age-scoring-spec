<div align="center">

<a href="https://mentalagehub.com/"><img src="assets/era-dial-logo.png" alt="MentalAgeHub — Era Dial Logo" width="84" height="84" /></a>

# Mental Age Scoring Spec & Stateless `#r=` Hash Codec

Reference specification and zero-dependency ES module implementation for the open 5-axis behavioral scoring model and privacy-first URL fragment sharing format used by **[MentalAgeHub](https://mentalagehub.com/)**.

[![MentalAgeHub — Era Atlas 5-Axis Mental Age & Personality Tests](assets/era-atlas-og-1200x630.png)](https://mentalagehub.com/)

</div>

> **Scope Disclaimer**: This model is built strictly for entertainment and personal self-reflection. It is **not** a clinical diagnostic, medical evaluation, or IQ test. For historical background on Alfred Binet's 1905 psychometric concept vs. modern recreational quizzes, read [Mental Age vs. Chronological Age](https://mentalagehub.com/mental-age-vs-chronological-age) or our psychology explainer [What Is Mental Age?](https://mentalagehub.com/what-is-mental-age).

---

## Why Open & Stateless?

Most online "mental age" quizzes operate as black boxes behind email capture gates or database-backed share links. MentalAgeHub keeps every step inspectable and 100% browser-local:

1. **Open Deterministic Formula**: Every scenario choice maps to an age anchor (`17–61`) across 5 behavioral axes:
   - Emotional Steadiness
   - Playfulness & Curiosity
   - Practical Foresight
   - Social Tempo
   - Risk Calibration
   $$\text{Mental Age} = \text{clamp}\big(\text{round}(36 + (\text{mean} - 36) \times 1.12),\; 15,\; 68\big)$$
2. **Zero-Server `#r=` Fragment Sharing**: Shareable result links pack the computed profile straight into the URL fragment (e.g., `https://mentalagehub.com/#r=36.28.12.73-53-64-81-42`). Because browsers never transmit `#fragments` in HTTP requests (RFC 3986), two friends can compare profiles side-by-side in the [Mental Age Calculator](https://mentalagehub.com/mental-age-calculator) with zero backend storage.

---

## `#r=` Fragment Grammar

```text
#r=<mentalAge>.<realAgeOr0>.<mode>.<steadiness>-<playfulness>-<foresight>-<social>-<risk>
```

| Segment | Range | Example | Meaning |
| :--- | :--- | :--- | :--- |
| `mentalAge` | `15..68` | `36` | Computed mental age |
| `realAgeOr0` | `0..120` | `28` | Optional chronological age (`0` = omitted) |
| `mode` | `12 \| 24` | `12` | Quick Mode (`12Q`) or Full Mode (`24Q`) |
| `axes` | 5 ints (`0..100`) | `73-53-64-81-42` | Normalized 5-axis breakdown |

---

## Usage & Verification

Requires Node.js 18+ (zero external dependencies):

```bash
npm test
```

```js
import { computeMentalAge, classifyArchetype } from "./src/scoring.mjs";
import { encodeResultHash, decodeResultHash } from "./src/hash-codec.mjs";

const mentalAge = computeMentalAge([35, 42, 29, 44, 38, 36, 40, 31, 39, 34, 41, 35]);
const archetype = classifyArchetype(mentalAge);
const hash = encodeResultHash({
  mentalAge,
  realAge: 28,
  mode: 12,
  axes: [73, 53, 64, 81, 42],
});

console.log({ mentalAge, archetype, hash });
console.log(decodeResultHash(`https://mentalagehub.com/${hash}`));
```

---

## Live Interactive Tools & Guides (Era Atlas Collection)

All 10 interactive tools and companion reference guides run 100% locally in the browser with zero sign-up:

- **Flagship Quiz & Friend PK**: [Mental Age Test](https://mentalagehub.com/) · [Mental Age Calculator & PK](https://mentalagehub.com/mental-age-calculator)
- **Age & Psychology Guides**: [Soul Age Test](https://mentalagehub.com/soul-age-test) · [Emotional Age Test](https://mentalagehub.com/emotional-age-test) · [Mental Age vs. Chronological Age](https://mentalagehub.com/mental-age-vs-chronological-age) · [What Is Mental Age?](https://mentalagehub.com/what-is-mental-age)
- **Personality & Visual Tools**: [Handwriting Personality Test](https://mentalagehub.com/handwriting-personality-test) · [Handwriting Analysis Chart](https://mentalagehub.com/handwriting-analysis-chart) · [7 Deadly Sins & Virtues Test](https://mentalagehub.com/7-deadly-sins-test) · [Anime Dere Type Test](https://mentalagehub.com/dere-test) · [Anime Dere Type Chart](https://mentalagehub.com/dere-type-chart) · [Four Temperaments Test](https://mentalagehub.com/four-temperaments-test) · [Moral Alignment Test](https://mentalagehub.com/moral-alignment-test) · [Color Personality Test](https://mentalagehub.com/color-personality-test)
- **Full Directory & German Edition**: [All 10 Era Atlas Tests](https://mentalagehub.com/tests) · [Deutsch — Geistiges Alter Test](https://mentalagehub.com/de)

## License

MIT
