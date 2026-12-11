import { describe, it, expect } from 'vitest';
import { checkNewsSource } from './check-news-lib';

const fetchReturning = (status: number, finalUrl: string) =>
  (async () => {
    const res = new Response('<html>ok</html>', { status });
    Object.defineProperty(res, 'url', { value: finalUrl });
    return res;
  }) as unknown as typeof fetch;

describe('checkNewsSource', () => {
  it('accepts a page that opens', async () => {
    expect(await checkNewsSource('https://blog.example.com/post', fetchReturning(200, 'https://blog.example.com/post'))).toEqual({ ok: true });
  });
  it('accepts a redirect within the same site', async () => {
    expect((await checkNewsSource('https://example.com/a', fetchReturning(200, 'https://www.example.com/a/'))).ok).toBe(true);
  });
  it('rejects a missing page', async () => {
    expect(await checkNewsSource('https://example.com/gone', fetchReturning(404, 'https://example.com/gone'))).toEqual({ ok: false, reason: 'HTTP 404' });
  });
  it('rejects a redirect to another site', async () => {
    expect(await checkNewsSource('https://example.com/a', fetchReturning(200, 'https://parked-domains.net/'))).toEqual({ ok: false, reason: 'redirects to another site: parked-domains.net' });
  });
  it('rejects plain http', async () => {
    expect(await checkNewsSource('http://example.com/a', fetchReturning(200, 'http://example.com/a'))).toEqual({ ok: false, reason: 'not https' });
  });
  it('reports a network failure', async () => {
    const failing = (async () => { throw new Error('getaddrinfo ENOTFOUND'); }) as unknown as typeof fetch;
    expect(await checkNewsSource('https://nope.example/a', failing)).toEqual({ ok: false, reason: 'unreachable: getaddrinfo ENOTFOUND' });
  });
});
