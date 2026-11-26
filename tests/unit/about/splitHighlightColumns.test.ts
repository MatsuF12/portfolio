import { describe, expect, it } from 'vitest';
import { splitHighlightColumns } from '@/components/sections/about/splitHighlightColumns';

describe('splitHighlightColumns', () => {
  it('splits an odd count into balanced columns', () => {
    expect(splitHighlightColumns(['a', 'b', 'c', 'd', 'e'])).toEqual([
      ['a', 'b', 'c'],
      ['d', 'e'],
    ]);
  });

  it('splits an even count evenly', () => {
    expect(splitHighlightColumns(['a', 'b', 'c', 'd'])).toEqual([
      ['a', 'b'],
      ['c', 'd'],
    ]);
  });
});