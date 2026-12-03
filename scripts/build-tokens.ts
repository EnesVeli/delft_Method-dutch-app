import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { parseTokens, type Tokens } from '../src/lib/design-tokens/tokens-schema';

/*
 * tokens.json ──▶ parseTokens (Zod, src/lib/design-tokens) ──▶ buildTokensCss ──▶ src/styles/tokens.css
 *
 * tokens.css holds plain CSS variables named exactly like the tokens (--surface, --radius-md,
 * --shadow-press, --type-title-size…). globals.css maps them to Tailwind utilities.
 */

export const SOURCE_PATH = 'docs/design-system/tokens.json';
export const OUTPUT_PATH = 'src/styles/tokens.css';

const HEADER =
  '/* GENERATED from docs/design-system/tokens.json by npm run tokens. Do not edit. */';

/** `"{delft}"` → `var(--delft)`; anything else is passed through. */
function resolveAlias(value: string): string {
  const alias = /^\{([a-z0-9-]+)\}$/.exec(value);
  return alias ? `var(--${alias[1]})` : value;
}

function declarations(entries: Array<[string, string]>, indent: string): string {
  return entries.map(([name, value]) => `${indent}--${name}: ${resolveAlias(value)};`).join('\n');
}

export function buildTokensCss(tokens: Tokens): string {
  const lightThemed: Array<[string, string]> = [];
  const darkThemed: Array<[string, string]> = [];
  const aliases: Array<[string, string]> = [];

  for (const token of [...tokens.color.tokens, ...tokens.shadow.tokens]) {
    if (typeof token.value === 'string') {
      // An alias follows whichever theme its target is in, so it only needs declaring once.
      aliases.push([token.name, token.value]);
    } else {
      lightThemed.push([token.name, token.value.light]);
      darkThemed.push([token.name, token.value.dark]);
    }
  }

  const families: Array<[string, string]> = Object.entries(tokens.type.families).map(
    ([name, stack]) => [`font-family-${name}`, stack],
  );

  const typeStyles: Array<[string, string]> = tokens.type.groups.flatMap((group) =>
    group.styles.flatMap((style): Array<[string, string]> => [
      [`type-${style.name}-family`, `var(--font-${group.family})`],
      [`type-${style.name}-size`, style.fontSize],
      [`type-${style.name}-line-height`, style.lineHeight],
      [`type-${style.name}-weight`, String(style.fontWeight)],
      [`type-${style.name}-tracking`, style.letterSpacing ?? 'normal'],
    ]),
  );

  const staticTokens: Array<[string, string]> = [
    ...tokens.spacing.tokens.map((t): [string, string] => [t.name, t.value]),
    ...tokens.radius.tokens.map((t): [string, string] => [t.name, t.value]),
  ];

  const root = [lightThemed, aliases, staticTokens, families, typeStyles]
    .filter((group) => group.length > 0)
    .map((group) => declarations(group, '  '))
    .join('\n\n');

  return [
    HEADER,
    '',
    ':root {',
    root,
    '}',
    '',
    '@media (prefers-color-scheme: dark) {',
    '  :root:not([data-theme="light"]) {',
    declarations(darkThemed, '    '),
    '  }',
    '}',
    '',
    ':root[data-theme="dark"] {',
    declarations(darkThemed, '  '),
    '}',
    '',
  ].join('\n');
}

function main(): void {
  const source: unknown = JSON.parse(readFileSync(resolve(SOURCE_PATH), 'utf8'));
  writeFileSync(resolve(OUTPUT_PATH), buildTokensCss(parseTokens(source)));
  console.log(`Wrote ${OUTPUT_PATH}`);
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  main();
}
