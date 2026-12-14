// Name a Tiny Holiday for Today: one invented holiday, name + a one-line
// way to celebrate it, inside 140 characters -> /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const HOLIDAY = {
  name: "Pocket-Sun Day",
  celebration: "hold a hot mug for one whole minute, then press your warm hands to a friend's cold cheeks",
};
const LIMITS = { maxChars: 140, minChars: 1 };

function validateHoliday(name: string, celebration: string): string {
  const text = `${name}: ${celebration}.`;
  if (name.trim().length < 3) throw new Error("holiday needs a real name");
  if (celebration.trim().length < 10) throw new Error("celebration must be doable today");
  if (text.length < LIMITS.minChars || text.length > LIMITS.maxChars)
    throw new Error(`entry must be 1..${LIMITS.maxChars} chars, got ${text.length}`);
  if (!text.trim()) throw new Error("entry must not be only whitespace");
  return text;
}

const entry = validateHoliday(HOLIDAY.name, HOLIDAY.celebration);
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
console.log(`${entry} (${entry.length} chars)`);
