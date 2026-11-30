#!/usr/bin/env node
/**
 * Zero-dependency ASTM B117-19 daily chamber log validator.
 * Usage:
 *   node scripts/validate-b117-log.mjs --temp 35.1 --saturator 47.0 --fallout 1.5 --ph 6.8 --nacl 5.0 --tilt 20
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const spec = JSON.parse(
  fs.readFileSync(path.join(__dirname, '..', 'data', 'astm-b117-parameters.json'), 'utf8')
).controlled_parameters;

const args = process.argv.slice(2);
const readArg = (flag, fallback) => {
  const idx = args.indexOf(flag);
  return idx !== -1 && args[idx + 1] !== undefined ? Number(args[idx + 1]) : fallback;
};

const reading = {
  temp: readArg('--temp', 35.0),
  saturator: readArg('--saturator', 47.0),
  fallout: readArg('--fallout', 1.5),
  ph: readArg('--ph', 6.8),
  nacl: readArg('--nacl', 5.0),
  tilt: readArg('--tilt', 20)
};

const checks = [
  ['Exposure Zone Temp (°C)', reading.temp, spec.exposure_zone_temp_c.min, spec.exposure_zone_temp_c.max],
  ['Salt Concentration (% NaCl)', reading.nacl, spec.solution_concentration_nacl_pct_mass.min, spec.solution_concentration_nacl_pct_mass.max],
  ['Collected Fallout (mL/h per 80 cm²)', reading.fallout, spec.collected_fallout_ml_per_hr_per_80cm2.min, spec.collected_fallout_ml_per_hr_per_80cm2.max],
  ['Collected Fog pH (25 °C)', reading.ph, spec.collected_solution_ph_at_25c.min, spec.collected_solution_ph_at_25c.max],
  ['Specimen Tilt (° from vertical)', reading.tilt, spec.specimen_inclination_deg_from_vertical.min, spec.specimen_inclination_deg_from_vertical.max]
];

let failed = 0;
console.log('ASTM B117-19 Neutral Salt Spray Log Audit');
console.log('-----------------------------------------');
for (const [label, val, min, max] of checks) {
  const ok = Number.isFinite(val) && val >= min && val <= max;
  if (!ok) failed++;
  console.log(`${ok ? 'PASS' : 'FAIL'} | ${label}: ${val} (allowed ${min}..${max})`);
}
console.log(`INFO | Saturator Tower Temp: ${reading.saturator} °C (typical 46–49 °C at 12–18 psi)`);
console.log(failed === 0 ? '\nRESULT: COMPLIANT WITH ASTM B117-19' : `\nRESULT: NON-COMPLIANT (${failed} out-of-tolerance parameter(s))`);
process.exit(failed === 0 ? 0 : 1);
