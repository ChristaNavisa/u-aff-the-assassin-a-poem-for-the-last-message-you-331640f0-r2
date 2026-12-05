// Delivered — a poem about the last message never sent.
// Writes one original poem to entry.txt in the output directory.
// No network, no extra files, no input: the poem is the program's own text.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const POEM = `I texted you on Tuesday.
The message went through.
You have been dead eleven months.

Two ticks turned blue,
as if somewhere you read it,
as if the dark keeps office hours.

I miss you. I typed it slow,
the way you fold a letter
you know will never be opened.

Somewhere a server keeps it warm for you,
my last words, delivered,
to a number that will never die, and never answer.
`;

// The gate accepts UTF-8 text of 1 to 1000 characters, not only white space.
const length = [...POEM].length;
if (length < 1 || length > 1000 || POEM.trim().length === 0) {
  throw new Error(`poem fails the gate: ${length} characters`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, POEM, "utf8");

// Verify the deliverable landed intact: a poem that never reaches its
// reader is the one failure this program can still catch itself.
const written = readFileSync(outFile, "utf8");
if (written !== POEM) {
  throw new Error("entry.txt differs from the poem after writing");
}
