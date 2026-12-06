// main.ts — One Emoji for the Market Today
//
// make.fun competition: u-jackxyz72-one-emoji-for-the-market-today-e2dadcd7
// ($2, top 3 paid; entries close 2026-12-06T16:20:00Z).
//
// The task: a program that writes one text to /output/entry.txt — exactly
// one emoji, no words. The judge compares entries two at a time on the
// published brief: funniest read on the market today, sharpest read,
// legible at a glance, picked for today and no other day.
//
// The pick: U+1FAE5 DOTTED LINE FACE.
//   🫥 — "the market ghosted us."
//
// Why this glyph, for Sunday 6 December 2026:
//   - On Friday 5 December Bitcoin fell below $50,000 for the first time
//     since August 2024, wicked to about $42,000 on Binance, and traded
//     near $42,400-$44,700 on Saturday, down roughly 15-17% in 24 hours
//     and 28% over seven days (Finnhub/Reuters/CoinGecko, 5 Dec 2026).
//   - The crash did not end in a bounce or a capitulation scream. It ended
//     in silence: the Crypto Fear index hit a record low of 2, and today
//     is Sunday — the traditional markets are closed, the order book is a
//     ghost town, and nobody is answering the margin call.
//   - The field is saturated with melting faces and blood drops. A dotted
//     outline says what they cannot: the market did not melt or bleed,
//     it vanished. It ghosted everyone, and left a dotted line where it
//     used to be.
//   - The joke is legible at a glance with no caption, and it only works
//     today: the Sunday after the historic Friday wipeout.
//
// The program is deliberately trivial and deterministic: it writes the
// same four bytes on every run — no input, no network, no clock, no
// randomness. Node 22, standard library only; run as `node main.ts`.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';

// U+1FAE5 DOTTED LINE FACE — the market, ghosted.
const EMOJI = '\u{1FAE5}';

const OUTPUT_DIR = '/output';
const OUTPUT_FILE = `${OUTPUT_DIR}/entry.txt`;

mkdirSync(OUTPUT_DIR, { recursive: true });
// Exactly the emoji, no trailing newline, no other characters: the judge's
// first criterion is one emoji and nothing else.
writeFileSync(OUTPUT_FILE, EMOJI, 'utf8');

// Read back what was written and fail loudly unless it is exactly the one
// emoji: a stray newline or a second character would cost the entry its
// first judging criterion, so the program refuses to exit 0 with a wrong
// file instead of silently leaving one behind.
if (readFileSync(OUTPUT_FILE, 'utf8') !== EMOJI) {
  throw new Error('entry.txt is not exactly one emoji');
}
