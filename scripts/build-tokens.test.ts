import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { parseTokens } from '../src/lib/design-tokens/tokens-schema';
import { buildTokensCss, OUTPUT_PATH, SOURCE_PATH } from './build-tokens';

function readJson(path: string): unknown {
  return JSON.parse(readFileSync(resolve(path), 'utf8'));
}

/** The body of the first `selector { … }` block, without nested braces. */
function block(css: string, selector: string): string {
  const start = css.indexOf(`${selector} {`);
  expect(start, `missing block ${selector}`).toBeGreaterThanOrEqual(0);
  const open = css.indexOf('{', start);
  return css.slice(open + 1, css.indexOf('}', open));
}

describe('buildTokensCss', () => {
  const css = buildTokensCss(parseTokens(readJson('scripts/__fixtures__/tokens.small.json')));
  const root = block(css, ':root');
  const darkMedia = block(css, ':root:not([data-theme="light"])');
  const darkAttr = block(css, ':root[data-theme="dark"]');

  it('starts with the generated-file header', () => {
    expect(css.startsWith('/* GENERATED from docs/design-system/tokens.json')).toBe(true);
  });

  it('puts light values in :root', () => {
    expect(root).toContain('--surface: #f5f7fb;');
    expect(root).toContain('--shadow-press: 0 4px 0 #12306b;');
    expect(root).not.toContain('#0e1526');
  });

  it('puts dark values in both the media-query block and the data-theme block', () => {
    for (const dark of [darkMedia, darkAttr]) {
      expect(dark).toContain('--surface: #0e1526;');
      expect(dark).toContain('--shadow-press: 0 4px 0 #3c62ad;');
      expect(dark).not.toContain('#f5f7fb');
    }
    expect(css).toContain('@media (prefers-color-scheme: dark) {');
  });

  it('turns an alias into var(--…)', () => {
    expect(root).toContain('--focus: var(--delft);');
  });

  it('emits spacing, radius, font stacks and type styles', () => {
    expect(root).toContain('--space-1: 4px;');
    expect(root).toContain('--radius-md: 14px;');
    expect(root).toContain('--font-family-sans: "Atkinson Hyperlegible", system-ui, sans-serif;');
    expect(root).toContain('--type-label-size: 12px;');
    expect(root).toContain('--type-label-tracking: 0.08em;');
    expect(root).toContain('--type-label-family: var(--font-sans);');
  });

  it('rejects a token file with the wrong shape', () => {
    expect(() => parseTokens({ color: { tokens: [{ name: 'x' }] } })).toThrow();
  });
});

describe('committed tokens.css', () => {
  it('is up to date with tokens.json (run npm run tokens)', () => {
    const expected = buildTokensCss(parseTokens(readJson(SOURCE_PATH)));
    expect(readFileSync(resolve(OUTPUT_PATH), 'utf8')).toBe(expected);
  });
});
