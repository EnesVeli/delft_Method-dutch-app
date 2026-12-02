import { describe, expect, it } from 'vitest';

import { cn } from './cn';

describe('cn', () => {
  it('joins class names with a single space', () => {
    expect(cn('a', 'b', 'c')).toBe('a b c');
  });

  it('ignores falsy values', () => {
    const isActive = false;
    expect(cn('a', isActive && 'b', undefined, null, '', 'c')).toBe('a c');
  });

  it('returns an empty string when there is nothing to join', () => {
    expect(cn()).toBe('');
    expect(cn(false, undefined)).toBe('');
  });
});
