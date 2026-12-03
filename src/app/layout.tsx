import type { Metadata } from 'next';
import { Atkinson_Hyperlegible, Bricolage_Grotesque } from 'next/font/google';
import './globals.css';

// Variable font so the opsz axis is available; weights 600 and 700 are what tokens.json uses.
const bricolageGrotesque = Bricolage_Grotesque({
  subsets: ['latin'],
  axes: ['opsz'],
  variable: '--font-bricolage-grotesque',
});

const atkinsonHyperlegible = Atkinson_Hyperlegible({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-atkinson-hyperlegible',
});

export const metadata: Metadata = {
  title: 'Delft Dutch',
  description:
    'A free, gamified web app that takes complete beginners from A0 to A2 Dutch through short, story-driven lessons built around everyday life in the Netherlands.',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang="en"
      className={`${bricolageGrotesque.variable} ${atkinsonHyperlegible.variable} h-full antialiased`}
    >
      <body className="bg-surface text-ink flex min-h-full flex-col font-sans">{children}</body>
    </html>
  );
}
