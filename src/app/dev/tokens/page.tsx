import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import tokensJson from '../../../../docs/design-system/tokens.json';
import { parseTokens } from '@/lib/design-tokens/tokens-schema';

export const metadata: Metadata = { title: 'Tokens · Delft Dutch (dev)' };

// Tailwind only generates classes it can see written out, so each type style is listed here.
const TYPE_CLASS: Record<string, string> = {
  'display-xl': 'text-display-xl',
  'display-lg': 'text-display-lg',
  title: 'text-title',
  stat: 'text-stat',
  'lesson-text': 'text-lesson',
  body: 'text-body',
  'body-strong': 'text-body-strong',
  caption: 'text-caption',
  label: 'text-label',
};

/** Dev-only visual check of the design-token port. Compare against the Design System artifact. */
export default function TokensPage() {
  if (process.env.NODE_ENV === 'production') notFound();

  const tokens = parseTokens(tokensJson);

  return (
    <main className="mx-auto flex w-full max-w-5xl flex-col gap-8 p-4 md:p-6">
      <header className="flex flex-col gap-1">
        <p className="text-label text-ink-muted">Dev only</p>
        <h1 className="text-display-lg">Design tokens</h1>
        <p className="text-body text-ink-muted">
          Follows the system theme. Add data-theme=&quot;dark&quot; or &quot;light&quot; on the html
          element to force one.
        </p>
      </header>

      <section aria-labelledby="colours" className="flex flex-col gap-3">
        <h2 id="colours" className="text-title">
          Colours
        </h2>
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {tokens.color.tokens.map((token) => (
            <li
              key={token.name}
              className="bg-surface-raised border-line flex flex-col overflow-hidden rounded-md border"
            >
              <div
                className="border-line h-16 border-b"
                style={{ background: `var(--${token.name})` }}
              />
              <div className="flex flex-col gap-1 p-3">
                <code className="text-body-strong">{token.name}</code>
                <span className="text-caption text-ink-muted">
                  {typeof token.value === 'string'
                    ? `alias of ${token.value}`
                    : `${token.value.light} / ${token.value.dark}`}
                </span>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="type" className="flex flex-col gap-3">
        <h2 id="type" className="text-title">
          Type
        </h2>
        <ul className="bg-surface-raised border-line divide-line flex flex-col divide-y rounded-md border">
          {tokens.type.groups.flatMap((group) =>
            group.styles.map((style) => (
              <li key={style.name} className="flex flex-col gap-1 p-4">
                <span className="text-caption text-ink-muted">
                  {style.name} · {style.fontSize}/{style.lineHeight} · {style.fontWeight} ·{' '}
                  {group.family}
                </span>
                <span className={TYPE_CLASS[style.name]}>{style.sample ?? style.name}</span>
              </li>
            )),
          )}
        </ul>
      </section>

      <section aria-labelledby="radii" className="flex flex-col gap-3">
        <h2 id="radii" className="text-title">
          Radii
        </h2>
        <ul className="flex flex-wrap gap-4">
          {tokens.radius.tokens.map((token) => (
            <li key={token.name} className="flex flex-col items-center gap-2">
              <div
                className="bg-delft-soft border-delft size-20 border-2"
                style={{ borderRadius: `var(--${token.name})` }}
              />
              <code className="text-caption">
                {token.name} · {token.value}
              </code>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="shadows" className="flex flex-col gap-3">
        <h2 id="shadows" className="text-title">
          Shadows
        </h2>
        <ul className="flex flex-wrap gap-6 pb-6">
          {tokens.shadow.tokens.map((token) => (
            <li key={token.name} className="flex flex-col items-center gap-3">
              <div
                className="bg-surface-raised h-16 w-36 rounded-md"
                style={{ boxShadow: `var(--${token.name})` }}
              />
              <code className="text-caption">{token.name}</code>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
