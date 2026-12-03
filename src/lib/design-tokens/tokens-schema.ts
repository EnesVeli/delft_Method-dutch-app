import { z } from 'zod';

// Shape of docs/design-system/tokens.json, shared by the token build script and /dev/tokens.
const themed = z.object({ light: z.string(), dark: z.string() });
const named = z.object({
  name: z.string().regex(/^[a-z0-9-]+$/),
  usage: z.string().optional(),
});

const tokensSchema = z.object({
  color: z.object({
    tokens: z.array(named.extend({ value: z.union([z.string(), themed]) })),
  }),
  type: z.object({
    families: z.record(z.string(), z.string()),
    groups: z.array(
      z.object({
        family: z.string(),
        styles: z.array(
          named.extend({
            fontSize: z.string(),
            lineHeight: z.string(),
            fontWeight: z.number(),
            letterSpacing: z.string().optional(),
            sample: z.string().optional(),
          }),
        ),
      }),
    ),
  }),
  spacing: z.object({ tokens: z.array(named.extend({ value: z.string() })) }),
  radius: z.object({ tokens: z.array(named.extend({ value: z.string() })) }),
  shadow: z.object({ tokens: z.array(named.extend({ value: themed })) }),
});

export type Tokens = z.infer<typeof tokensSchema>;

export function parseTokens(json: unknown): Tokens {
  return tokensSchema.parse(json);
}
