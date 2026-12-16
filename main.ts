// Cold Lavender, Warm Mahogany — original inspired-by Mahogany Teakwood
// candle recipe built only from its public notes. Writes /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt). All amounts are validated below.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const WAX_G = 200;
const LOAD_PCT = 8; // fragrance load, % of wax weight (soy range 6-10%)
const FRAGRANCE_G = (WAX_G * LOAD_PCT) / 100; // 16 g
const TOTAL_G = WAX_G + FRAGRANCE_G; // 216 g pour

// One candle-grade accord per public note, grams of the 16 g fragrance.
const ACCORDS: Array<[string, number]> = [
  ["rich mahogany accord", 5.6],
  ["black teakwood", 4.8],
  ["dark oak", 3.2],
  ["frosted lavender", 2.4],
];

const MELT_C = 72; // soy container wax, double boiler
const ADD_C = 63; // fragrance in off the heat
const POUR_C = 57;

function check(cond: boolean, msg: string): void {
  if (!cond) throw new Error(msg);
}

const accordSum = ACCORDS.reduce((s, [, g]) => s + g, 0);
check(Math.abs(accordSum - FRAGRANCE_G) < 1e-9, "accords must sum to fragrance");
check(LOAD_PCT >= 6 && LOAD_PCT <= 10, "soy load out of range");
check(TOTAL_G === 216, "pour total");
check(MELT_C > ADD_C && ADD_C > POUR_C, "temperature order");

const accordList = ACCORDS.map(([n, g]) => `${n} ${g.toFixed(1)} g`).join(", ");

// Cumulative scale checkpoints so a first-timer can weigh the blend into one
// tared cup without re-zeroing: 5.6, 10.4, 13.6, 16.0 g.
let running = 0;
const checkpoints = ACCORDS.map(([, g]) => (running += g).toFixed(1)).join(", ");
check(Math.abs(running - FRAGRANCE_G) < 1e-9, "checkpoints must end at fragrance");

// Jar check: 216 g pour is ~240-251 ml (0.86-0.90 g/ml), so a 250 ml jar
// could not leave 12 mm headspace at 70 mm across; a 300 ml jar leaves
// ~13-16 mm, matching the entry. First burn to a full melt pool prevents
// tunnelling, the classic beginner failure this recipe previously omitted.
const entry = `Cold Lavender, Warm Mahogany — an original inspired-by Mahogany Teakwood candle, from public notes only.

Makes one ${TOTAL_G} g candle in a warmed, dry 300 ml jar, 70 mm across, CD-12 cotton wick stuck centred.
Weigh ${WAX_G} g soy container wax. Fragrance ${FRAGRANCE_G} g (${LOAD_PCT}% of wax weight), candle-grade oils — ${accordList}. Tared-cup checkpoints: ${checkpoints} g. Woods carry it; lavender is the cold lift, never soapy.

Melt wax in a double boiler to ${MELT_C}°C, never past 80°C. Off heat, cool to ${ADD_C}°C, add fragrance, stir gently 2 minutes so it binds, not sweats out. At ${POUR_C}°C pour slowly down the jar wall, leaving 12 mm headspace, peg wick straight, leave untouched 24 hours. Cure 14 days before first burn; soy needs it for throw. Trim wick to 5 mm; first burn 3–4 hours to a full melt pool.

Burn-safety: never leave unattended, keep from drafts/flammables, burn max 4 hours at a stretch, and discard at 12 mm of wax left.`;

for (const note of ["mahogany", "teakwood", "dark oak", "frosted lavender"]) {
  check(entry.toLowerCase().includes(note), `missing note: ${note}`);
}
const chars = [...entry].length;
check(chars >= 1 && chars <= 1000, `entry is ${chars} chars, gate is 1-1000`);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`wrote entry.txt: ${chars} chars, ${TOTAL_G} g pour, ${LOAD_PCT}% load`);
