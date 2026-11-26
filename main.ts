// One Word From Grandma — make.fun entry.
//
// The program writes exactly one word to /output/entry.txt: the single word
// my grandma would text about AI. A real word, warm and a little baffled,
// tied to robots and machines, funny in one word with no caption.
//
// The word: Roboot.
//
// Why this word, and no other: it is how a grandma types "robot" — she hears
// the word, spells it the way it sounds to her, and sends it with love. It
// is not a sentence, not a slogan, not an explanation. One word, six letters,
// a typo she would actually make, and the joke lands on its own: the machine
// that is supposed to be clever, named by someone who loves it anyway.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The one word. Exactly one word, 1 to 30 characters, no punctuation, no
// trailing sentence — the gate refuses anything else.
const WORD = 'Roboot';

// Where the word goes. MAKEFUN_OUTPUT_DIR wins, --output overrides it,
// /output is the grader's default.
function outputDirectory(): string {
  const argv = process.argv;
  const slot = argv.indexOf('--output');
  if (slot >= 0 && slot + 1 < argv.length) return argv[slot + 1]!;
  const joined = argv.find((item) => item.startsWith('--output='));
  if (joined !== undefined) return joined.slice('--output='.length);
  return process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
}

// The gate checks the file is 1 to 30 characters of UTF-8 text, not only
// white space, so check the word before writing it, and fail loudly rather
// than hand in a word the gate would score 0. A word with a space in it is
// two words, not one, so spaces are refused too — the judge reads exactly
// one word, and "Roboot" is one word, six letters, no spaces, no punctuation.
function checkWord(word: string): void {
  if (word.trim().length === 0) throw new Error('the word is empty');
  if (word.length > 30) throw new Error(`the word is ${word.length} characters, over the 30 limit`);
  if (/\s/.test(word)) throw new Error('the entry must be exactly one word, no spaces');
}

const out = outputDirectory();
checkWord(WORD);
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), WORD, 'utf8');
process.stdout.write(`grandma: wrote ${join(out, 'entry.txt')} — ${WORD}\n`);
