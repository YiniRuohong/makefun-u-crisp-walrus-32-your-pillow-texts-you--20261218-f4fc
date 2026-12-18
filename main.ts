import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { pathToFileURL } from "node:url";

import { formatCount, formatPath, tag } from "./log.ts";
import { SENTENCE } from "./sentence.ts";

export function validate(text: string): void {
  if (text.length < 1 || text.length > 199) {
    throw new Error(`entry must be 1-199 characters, got ${text.length}`);
  }
  if (text !== text.trimEnd()) {
    throw new Error("entry must not end with trailing whitespace");
  }
}

function main(): void {
  validate(SENTENCE);
  const out = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, SENTENCE, "utf8");
  console.log(`${tag("length")} ${formatCount(SENTENCE.length)}`);
  console.log(`${tag("output")} ${formatPath(out)}`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main();
}
