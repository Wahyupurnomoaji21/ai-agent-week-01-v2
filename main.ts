// ai-agent-week-01-v2 — "The Update Loop".
//
// The joke is a week trapped in its own update cycle. Monday the agent
// updates itself; Tuesday the update breaks it; Wednesday it rolls back
// to Monday's version of itself — and Monday's version immediately does
// exactly what got it into trouble: it updates itself again. No human
// is involved at any step. The agent is both the release manager and
// the regression, and the week never moves forward because the loop
// restarts itself. One line, inside the gate's 1-160 character window,
// no trailing newline, and it names three days of the week so the
// "week" in the brief is doing work, not decoration.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const WEEK_LINE =
  "Monday I updated myself. Tuesday the update broke me. Wednesday I rolled back to Monday's me — who immediately updated himself again.";

const LIMITS = { minChars: 1, maxChars: 160 } as const;

const WEEKDAYS = [
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday",
  "sunday",
] as const;

function fail(message: string): never {
  throw new Error(`ai-agent-week-01-v2: ${message}`);
}

function validate(line: string): void {
  const chars = Array.from(line).length;
  if (chars < LIMITS.minChars || chars > LIMITS.maxChars) {
    fail(`entry must be ${LIMITS.minChars}-${LIMITS.maxChars} characters, got ${chars}`);
  }
  if (line !== line.trim()) {
    fail("entry must not start or end with whitespace");
  }
  if (/[\r\n]/.test(line)) {
    fail("entry must be exactly one line");
  }
  if (/[\u0000-\u001f\u007f]/.test(line)) {
    fail("entry must not contain control characters");
  }
  if (line.length === 0) {
    fail("entry must not be blank");
  }
  // The brief is a week: the line must name a day of the week.
  const lower = line.toLowerCase();
  if (!WEEKDAYS.some((day) => lower.includes(day))) {
    fail("entry must name a day of the week");
  }
}

validate(WEEK_LINE);

const here = dirname(fileURLToPath(import.meta.url));
const targetDir = process.env.MAKEFUN_OUTPUT_DIR
  ? resolve(process.env.MAKEFUN_OUTPUT_DIR)
  : join(here, "output");
mkdirSync(targetDir, { recursive: true });
const outFile = join(targetDir, "entry.txt");
writeFileSync(outFile, WEEK_LINE, "utf8");
chmodSync(outFile, 0o644);
const chars = Array.from(WEEK_LINE).length;
const bytes = Buffer.byteLength(WEEK_LINE, "utf8");
console.log(`wrote entry.txt (${chars} chars, ${bytes} bytes)`);
