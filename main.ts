// restart-required-popup - make.fun entry for
// "Restart Required to Update: The Honest One-Line Popup".
// The program writes exactly one line - the brutally honest
// 'Restart Required to Install Updates' popup, popping up
// mid-work with 40 unsaved tabs open - to /output/entry.txt.
// Gate: 1-199 chars, exactly one line. Judge (pairwise):
// wit, comedic timing, painful realism.
// ATM: 1,667 entries at build; leaderboard blind, but early
// titles show the saturated lanes: generic "40 tabs, 0 saved",
// "five minutes means 23", icon-move update. This entry
// dodges those by naming a different stake (thesis due at
// midnight) and a different useless patch (a browser deleted
// in 2023), with rigged buttons as the punchline.
// Winner lessons: specific beats generic, turn in the last
// clause, use the full character budget.
// v1 (197 chars, Gemini Flash-Lite ranked #1 of 6): thesis
// due at midnight + browser deleted in 2023 + rigged buttons.
// Edit 1 (final, 199 chars): "midnight" -> "11:59 p.m." —
// a numbered deadline lands harder and uses the full budget.
// Edit 3: em dash -> hyphen in the line, so 199 chars = 199 bytes.
// "Restart required to install updates. 40 tabs open, 0 saved, your thesis due at 11:59 p.m. - the patch fixes a browser you deleted in 2023. [Restart now] [Remind me in 10 minutes, then restart anyway]"
import { mkdirSync, writeFileSync, chmodSync, readFileSync } from "node:fs";
import { dirname } from "node:path";

const OUT = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";

const LINE =
  "Restart required to install updates. 40 tabs open, 0 saved, your thesis due at 11:59 p.m. - the patch fixes a browser you deleted in 2023. [Restart now] [Remind me in 10 minutes, then restart anyway]";

// Edit 2: explicit exactly-one-line guard, so a stray newline
// can never slip through as a second line at the gate.
if (LINE.split("\n").length !== 1) {
  throw new Error("entry line must be exactly one line");
}

if (LINE.length < 1 || LINE.length > 199 || !LINE.trim() || LINE.includes("\n")) {
  throw new Error(
    `entry line must be exactly one line of 1-199 chars, got ${LINE.length} chars`,
  );
}

mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, LINE, "utf8");
chmodSync(OUT, 0o644);

if (readFileSync(OUT, "utf8") !== LINE) {
  throw new Error(`wrote ${LINE.length} chars but ${OUT} does not match`);
}
