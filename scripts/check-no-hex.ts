import { readdirSync, readFileSync } from 'node:fs';
import { join, relative } from 'node:path';

// Colours must come from design tokens; the generated tokens.css is the only place a hex may live.
const ROOT = 'src';
const ALLOWED = new Set([join('src', 'styles', 'tokens.css')]);
const HEX = /#(?:[0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{3,4})\b/g;

function* files(dir: string): Generator<string> {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) yield* files(path);
    else yield path;
  }
}

const hits: string[] = [];
for (const path of files(ROOT)) {
  if (ALLOWED.has(path)) continue;
  readFileSync(path, 'utf8')
    .split('\n')
    .forEach((line, i) => {
      for (const match of line.matchAll(HEX))
        hits.push(`${relative('.', path)}:${i + 1}: ${match[0]}`);
    });
}

if (hits.length > 0) {
  console.error(`Hard-coded hex colours found (use design tokens instead):\n${hits.join('\n')}`);
  process.exit(1);
}
