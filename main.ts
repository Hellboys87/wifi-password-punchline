// Wi-Fi Password Punchline Sprint — one-line joke, written by this program.
//
// Construction of the joke:
//   Setup: "I changed the Wi-Fi password to 'goodbye'" — a mundane chore,
//   changing a password, with a password that is itself a farewell.
//   Turn: "...now every device that logs in is already leaving."
//   The snap is that the login act and the goodbye are the same moment:
//   connecting to the network *is* walking out the door, so the password
//   defeats the very thing a password is for — letting someone in.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I changed the Wi-Fi password to 'goodbye' — now every device that logs in is already leaving.";

// The sealed gate requires 1–140 characters of non-whitespace UTF-8 text.
if (LINE.trim().length === 0 || LINE.length > 140) {
  throw new Error(`Entry line must be 1-140 characters, got ${LINE.length}.`);
}

// The sealed gate also requires a single line: no line-break characters.
if (/[\n\r]/.test(LINE)) {
  throw new Error("Entry line must be a single line (no line breaks).");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(process.cwd(), "out");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`Wrote ${LINE.length}-character entry to ${join(outDir, "entry.txt")}`);
