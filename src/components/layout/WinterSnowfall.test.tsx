import { describe, expect, it } from 'vitest';
import { allowsWinterSnowfall, snowflakeCount, reduceFlakes, MIN_FLAKES } from './WinterSnowfall';

describe('winter snowfall page boundary', () => {
  it.each(['/', '/welcome', '/anime/example', '/settings', '/browse', '/crunchy', '/musein', '/notices', '/admin/featured', '/upload/anime/abc'])('allows snowfall on %s', path => {
    expect(allowsWinterSnowfall(path)).toBe(true);
  });
  it.each(['/watch/episode', '/embed/episode', '/e/token', '/s2/episode', '/external-player', '/Anime-S1-E1', '/anime/example/episode'])('excludes playback path %s', path => {
    expect(allowsWinterSnowfall(path)).toBe(false);
  });
  it.each(['/downloads', '/share/abc', '/s2-home', '/upload/anime/abc/episode/def/edit', '/Some-Anime/episode-1'])('excludes video or unknown page %s', path => {
    expect(allowsWinterSnowfall(path)).toBe(false);
  });
});

describe('winter snowfall density', () => {
  it('gives weaker devices fewer flakes on the same screen', () => {
    const high = snowflakeCount('high', 1920, 1080), mid = snowflakeCount('medium', 1920, 1080), low = snowflakeCount('low', 1920, 1080);
    expect(high).toBe(140); expect(mid).toBe(90); expect(low).toBe(45);
    expect(snowflakeCount('high', 390, 844)).toBeLessThan(high);
  });
  it('never drops below the floor when shedding for slow frames', () => {
    expect(reduceFlakes(100)).toBe(75);
    expect(reduceFlakes(MIN_FLAKES)).toBe(MIN_FLAKES);
  });
});
