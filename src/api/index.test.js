import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { getItem, listItems } from './index.js';

const pages = [
  { page: 1, total_pages: 2, ads: [{ id: 'a', title: 'First' }] },
  { page: 2, total_pages: 2, ads: [{ id: 'b', title: 'Second' }] },
];

describe('api', () => {
  beforeEach(() => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({ ok: true, json: async () => pages }),
    );
  });
  afterEach(() => vi.unstubAllGlobals());

  it('returns the requested page, accepting numeric strings', async () => {
    expect((await listItems(2)).ads[0].id).toBe('b');
    expect((await listItems('1')).ads[0].id).toBe('a');
  });

  it('defaults to the first page', async () => {
    expect((await listItems()).page).toBe(1);
  });

  it.each([0, 3, -1, 1.5, 'x'])('rejects page %s', async (page) => {
    await expect(listItems(page)).rejects.toThrow('Page not found');
  });

  it('finds an item on any page', async () => {
    expect((await getItem('b')).title).toBe('Second');
    await expect(getItem('zzz')).rejects.toThrow('Item not found');
  });

  it('fails clearly when the data cannot be loaded', async () => {
    fetch.mockResolvedValue({ ok: false, status: 503 });
    await expect(listItems(1)).rejects.toThrow('HTTP 503');
  });
});
