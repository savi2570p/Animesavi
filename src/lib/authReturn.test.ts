import { beforeEach, expect, it } from 'vitest';
import { AUTH_RETURN_TTL_MS, rememberReturnPath, safeReturnPath, signInUrlFor, takeReturnPath } from './authReturn';

beforeEach(() => sessionStorage.clear());

it('accepts only paths on this site', () => {
  expect(safeReturnPath('/watch/abc/1/2?server=lmx')).toBe('/watch/abc/1/2?server=lmx');
  for (const bad of ['https://evil.example/x', '//evil.example', '/\\evil.example', 'watch/1', 'javascript:alert(1)', '/auth', '/auth?next=/x', '', null]) {
    expect(safeReturnPath(bad)).toBeNull();
  }
});

it('builds a sign-in link that carries the episode, and a plain one for unsafe input', () => {
  expect(signInUrlFor('/watch/abc/1/2')).toBe('/auth?next=%2Fwatch%2Fabc%2F1%2F2');
  expect(signInUrlFor('//evil.example')).toBe('/auth');
});

it('hands the remembered episode back once, and not after it has expired', () => {
  rememberReturnPath('/watch/abc/1/2', 1_000);
  expect(takeReturnPath(2_000)).toBe('/watch/abc/1/2');
  expect(takeReturnPath(2_000)).toBeNull();
  rememberReturnPath('/watch/abc/1/2', 1_000);
  expect(takeReturnPath(1_000 + AUTH_RETURN_TTL_MS + 1)).toBeNull();
});
