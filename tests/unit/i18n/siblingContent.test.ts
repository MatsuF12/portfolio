import { describe, expect, it } from 'vitest';
import { getContent } from '@/i18n/getContent';
import { siblingItemLists } from '@/i18n/siblingContent';

describe('siblingItemLists', () => {
  it('returns only the other locales whose list content differs', () => {
    const enGroup = getContent('en').expertise.find(
      ({ id }) => id === 'practices',
    );
    expect(enGroup).toBeDefined();

    const siblings = siblingItemLists(
      'en',
      (content) => content.expertise.find(({ id }) => id === 'practices')?.items,
      enGroup!.items,
    );

    expect(siblings.length).toBeGreaterThan(0);
    expect(siblings.every((list) => list.join() !== enGroup!.items.join())).toBe(
      true,
    );
  });

  it('returns an empty list when every locale already matches', () => {
    const lists = siblingItemLists(
      'en',
      () => ['A', 'B'],
      ['A', 'B'],
    );
    expect(lists).toEqual([]);
  });
});