import { beforeEach, expect, it, vi } from 'vitest';

const { query } = vi.hoisted(() => ({ query: { select: vi.fn(), eq: vi.fn(), order: vi.fn() } }));
vi.mock('@/integrations/supabase/client', () => ({ supabase: { from: () => query } }));
vi.mock('@/lib/imageOptimization', () => ({ preloadImages: vi.fn() }));

const row = { anime: { id: '1', title: 'First', genres: [] } };

beforeEach(() => {
  vi.resetModules();
  query.select.mockReset().mockReturnValue(query);
  query.eq.mockReset().mockReturnValue(query);
  query.order.mockReset();
});

it('reuses a lineup requested moments earlier and refetches once it is older than the reuse window', async () => {
  query.order.mockResolvedValue({ data: [row] });
  const { loadHeroLineup, HERO_LINEUP_REUSE_MS } = await import('./heroLineup');
  const first = await loadHeroLineup(1_000);
  const second = await loadHeroLineup(1_000 + HERO_LINEUP_REUSE_MS - 1);
  expect(second).toBe(first);
  expect(query.order).toHaveBeenCalledTimes(1);
  await loadHeroLineup(1_000 + HERO_LINEUP_REUSE_MS);
  expect(query.order).toHaveBeenCalledTimes(2);
});

it('does not reuse a failed request', async () => {
  query.order.mockRejectedValueOnce(new Error('offline')).mockResolvedValue({ data: [row] });
  const { loadHeroLineup } = await import('./heroLineup');
  await expect(loadHeroLineup(1_000)).rejects.toThrow('offline');
  const items = await loadHeroLineup(1_001);
  expect(items.map(i => i.title)).toEqual(['First']);
});
