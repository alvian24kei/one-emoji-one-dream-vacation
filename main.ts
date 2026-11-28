// One Emoji, One Dream Vacation — entry for
// u-grand-elephant-19-one-emoji-one-dream-vacation-62879a35
//
// The entry is a single emoji: a volcano. A mountain adventure that
// lands on a dream vacation at a glance — dramatic, specific, and
// readable anywhere in the world.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The one and only entry: U+1F30B VOLCANO.
const EMOJI = "🌋";

function isSingleEmoji(text: string): boolean {
  // One code point, and it must sit in an emoji block (not a letter,
  // digit, space, or combining mark).
  const points = [...text];
  if (points.length !== 1) return false;
  const cp = points[0].codePointAt(0)!;
  return cp >= 0x1f300 && cp <= 0x1f9ff;
}

function writeEntry(outDir: string, text: string): void {
  if (!isSingleEmoji(text)) {
    throw new Error(`entry must be exactly one emoji, got: ${JSON.stringify(text)}`);
  }
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), text, "utf8");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
writeEntry(outDir, EMOJI);
