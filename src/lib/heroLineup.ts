import { supabase } from '@/integrations/supabase/client';
import { getViewCount } from '@/lib/viewCount';
import { preloadImages } from '@/lib/imageOptimization';

export interface FeaturedAnimeItem {
  id: string;
  title: string;
  description: string | null;
  thumbnail: string | null;
  banner: string | null;
  genres: string[];
  views: number;
  status: string | null;
  type: string | null;
  year: number | null;
}

const HERO_LINEUP = [
  'Hanaori-san Still Wants to Fight in the Next Life',
  'Smoking Behind the Supermarket with You',
  'Chainsmoker cat',
  'Yowayowa Sensei',
  'The Rising of the Shield Hero',
  'Clevatess',
  'Re: Zero – Starting Life in Another World',
  "Tamon's B-side",
  'Sparks of tomorrow',
  'Trapped in a Dating Sim: The World of Otome Games Is Tough for Mobs',
];

const ANIME_FIELDS = 'id, title, description, cover_image, banner_image, genres, view_count, status, type, release_year';

const toItem = (anime: any, overrides: { title?: string | null; cover?: string | null; banner?: string | null } = {}): FeaturedAnimeItem => ({
  id: anime.id,
  title: overrides.title || anime.title,
  description: anime.description,
  thumbnail: overrides.cover || anime.cover_image,
  banner: overrides.banner || anime.banner_image,
  genres: anime.genres || [],
  views: getViewCount(anime.title, anime.view_count),
  status: anime.status,
  type: anime.type,
  year: anime.release_year,
});

async function fetchHeroLineup(): Promise<FeaturedAnimeItem[]> {
  const { data: lineup } = await supabase
    .from('featured_hero_lineup')
    .select(`position, custom_title, custom_cover_url, custom_banner_url, is_active, anime:anime_id ( ${ANIME_FIELDS} )`)
    .eq('is_active', true)
    .order('position', { ascending: true });

  const fromLineup = (lineup || [])
    .filter((row: any) => row.anime)
    .map((row: any) => toItem(row.anime, { title: row.custom_title, cover: row.custom_cover_url, banner: row.custom_banner_url }));
  if (fromLineup.length > 0) return fromLineup;

  const { data, error } = await supabase
    .from('anime')
    .select(ANIME_FIELDS)
    .order('view_count', { ascending: false })
    .limit(60);
  if (error) throw error;
  if (!data?.length) return [];

  const norm = (s: string) => s?.toLowerCase().replace(/[\s.]+/g, '') || '';
  const byTitle = (t: string) =>
    data.find(a => a.title?.toLowerCase() === t.toLowerCase()) ||
    data.find(a => a.title?.toLowerCase().includes(t.toLowerCase())) ||
    data.find(a => norm(a.title) === norm(t)) ||
    data.find(a => norm(a.title).includes(norm(t)));

  const matched: typeof data = [];
  const seen = new Set<string>();
  for (const t of HERO_LINEUP) {
    const f = byTitle(t);
    if (f && !seen.has(f.id)) { matched.push(f); seen.add(f.id); }
  }
  const ranked = [...data].sort((a, b) => getViewCount(b.title, b.view_count) - getViewCount(a.title, a.view_count));
  for (const a of ranked) {
    if (matched.length >= 10) break;
    if (!seen.has(a.id)) { matched.push(a); seen.add(a.id); }
  }
  return matched.slice(0, 10).map(a => toItem(a));
}

/** How long a lineup fetched ahead of the homepage may be handed to it. */
export const HERO_LINEUP_REUSE_MS = 30_000;

let pending: { at: number; promise: Promise<FeaturedAnimeItem[]> } | null = null;

/**
 * Homepage hero lineup: the admin-managed featured_hero_lineup, falling back
 * to popular titles. A request started moments earlier (e.g. by a page that is
 * about to send the visitor home) is reused instead of repeated; failures are
 * never reused.
 */
export function loadHeroLineup(now: number = Date.now()): Promise<FeaturedAnimeItem[]> {
  if (pending && now - pending.at < HERO_LINEUP_REUSE_MS) return pending.promise;
  const entry = { at: now, promise: fetchHeroLineup() };
  entry.promise.catch(() => { if (pending === entry) pending = null; });
  pending = entry;
  return entry.promise;
}

/**
 * Called by pages that will redirect to the homepage shortly: fetches the hero
 * lineup and its first banners now so the homepage paints without waiting.
 */
export function warmHomepageHero(): void {
  loadHeroLineup()
    .then(items => preloadImages(items.slice(0, 2).map(a => a.banner || a.thumbnail)))
    .catch(() => { /* the homepage retries on its own */ });
}
