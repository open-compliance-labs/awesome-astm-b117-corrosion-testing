# Awesome ASTM B117 & ISO 9227 Corrosion Testing Resources

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

A curated, open-source engineering reference for **ASTM B117-19** (*Standard Practice for Operating Salt Spray (Fog) Apparatus*) and **ISO 9227** (*Corrosion tests in artificial atmospheres — Salt spray tests*), maintained for materials science educators, electroplating QA labs, and coatings engineers.

Includes machine-readable tolerance limits ([`data/astm-b117-parameters.json`](data/astm-b117-parameters.json)) and a zero-dependency Node.js daily chamber check validator ([`scripts/validate-b117-log.mjs`](scripts/validate-b117-log.mjs)).

---

## Core Primary Standards

- [ASTM B117-19](https://www.astm.org/b0117-19.html) — Standard Practice for Operating Salt Spray (Fog) Apparatus (official ASTM International specification).
- [ISO 9227:2022](https://www.iso.org/standard/83610.html) — Corrosion tests in artificial atmospheres — Salt spray tests (NSS, AASS, and CASS).
- [ASTM D610](https://www.astm.org/d0610-08r19.html) — Standard Practice for Evaluating Degree of Rusting on Painted Steel Surfaces.
- [ASTM D1654](https://www.astm.org/d1654-08r16e01.html) — Standard Test Method for Evaluation of Painted or Coated Specimens Subjected to Corrosive Environments (scribe creep rating).
- [ASTM D714](https://www.astm.org/d0714-02r17.html) — Standard Test Method for Evaluating Degree of Blistering of Paints.
- [ASTM G85](https://www.astm.org/g0085-19.html) — Standard Practice for Modified Salt Spray (Fog) Testing (Acetic Acid, Acidified Sea Water, and Prohesion cyclic protocols).
- [ASTM D1193](https://www.astm.org/d1193-06r18.html) — Standard Specification for Reagent Water (Type IV required for B117 NaCl brine preparation).

## Professional Associations & Academic References

- [AMPP (Association for Materials Protection and Performance)](https://www.ampp.org/) — Formerly NACE International & SSPC; global coatings inspector certification and corrosion engineering education.
- [NIST Materials Measurement Laboratory](https://www.nist.gov/mml) — Federal reference data on metallic corrosion, surface engineering, and durability testing.
- [Q-Lab Technical Library — ASTM B117 Overview](https://www.q-lab.com/en-us/test-methods/corrosion) — Practical notes on fallout collection funnels, saturator tower temperatures, and common chamber calibration errors.
- [Ascott Analytical Corrosion Testing Guides](https://www.ascott-analytical.com/standards/astm-b117/) — Reference summary of B117 vs cyclic corrosion test (CCT) methods.

## Interactive Browser Labs & QA Utilities

- [Interactive 3D ASTM B117 Salt Spray Virtual Lab (DraftGrid)](https://step2stl.online/astm-b117-salt-spray-virtual-lab) — Browser-native 3D salt fog cabinet with X-ray saturator tower cutaway, 35 °C / 47 °C parameter controls, 48h ASTM D610 progression, and offline zero-PII SCORM 1.2 export for Canvas/Moodle.
- [ISO 10303-21 STEP to STL Local CAD Inspector](https://step2stl.online/) — Zero-upload browser CAD utility for checking test coupon fixture dimensions and 3D-printing specimen racks (`15°–30°` B117 inclination jigs).

## Quick Tolerance Reference (ASTM B117-19 NSS)

| Parameter | ASTM B117-19 Limit | Common Lab Failure Mode |
| --- | --- | --- |
| Salt Solution | `5.0% ± 1.0%` NaCl by mass (Type IV water) | Hard tap water leaves mineral scale & blocks nozzles |
| Exposure Zone Temperature | `35.0 °C ± 1.1 °C` (`95 °F`) | Chamber lid opened too frequently during 16h collection |
| Saturator Bubble Tower | `46–49 °C` (typical `47 °C` at `14 psi`) | Dry compressed air causes salt crusting on specimens |
| Collected Fallout Rate | `1.0–2.0 mL/h` per `80 cm²` horizontal funnel | Misaligned atomizer pressure or clogged tower riser |
| Collected Solution pH | `6.5–7.2` (measured at `25 °C`) | CO₂ absorption or contaminated NaCl stock |
| Specimen Support Angle | `15°–30°` from vertical (non-contacting) | Drip transfer from upper coupons onto lower panels |

## Run the Zero-Dependency Chamber Log Validator

```bash
node scripts/validate-b117-log.mjs --temp 35.1 --saturator 47.0 --fallout 1.4 --ph 6.9 --nacl 5.0 --tilt 20
```

Returns exit code `0` when all readings comply with ASTM B117-19 limits, or `1` with explicit out-of-tolerance diagnostics.

## License

Released under the [MIT License](LICENSE).
