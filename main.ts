import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "print(sorted(set(range(2,100))-{p*q for p in range(2,10) for q in range(p,50)}))";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
// No trailing newline: the tie-break favours fewer entry bytes.
writeFileSync(`${out}/entry.txt`, entry);
