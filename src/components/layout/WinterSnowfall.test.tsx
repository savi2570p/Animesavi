import { describe, expect, it } from 'vitest';
import { allowsWinterSnowfall } from './WinterSnowfall';

describe('winter snowfall page boundary', () => {
  it.each(['/', '/welcome', '/anime/example'])('allows snowfall on %s', path => {
    expect(allowsWinterSnowfall(path)).toBe(true);
  });
  it.each(['/watch/episode', '/embed/episode', '/e/token', '/s2/episode', '/external-player', '/Anime-S1-E1', '/anime/example/episode'])('excludes playback path %s', path => {
    expect(allowsWinterSnowfall(path)).toBe(false);
  });
  it.each(['/settings', '/browse', '/crunchy', '/musein', '/notices'])('excludes other page %s', path => {
    expect(allowsWinterSnowfall(path)).toBe(false);
  });
});