import { describe, expect, test } from 'vitest';
import { MAX_TEXT, searchExa } from './exa.ts';

function fakeFetch(status: number, body: unknown) {
  const calls: { url: string; init: RequestInit }[] = [];
  const impl = (async (url: string, init: RequestInit) => {
    calls.push({ url, init });
    return new Response(JSON.stringify(body), { status });
  }) as unknown as typeof fetch;
  return { impl, calls };
}

describe('searchExa', () => {
  test('asks for the last week with page text, sending the key only in the header', async () => {
    const { impl, calls } = fakeFetch(200, { results: [] });
    await searchExa('playwright agents', new Date('2026-12-04T06:00:00Z'), 'k3y', impl);
    expect(calls[0].url).toBe('https://api.exa.ai/search');
    expect(calls[0].init.method).toBe('POST');
    expect((calls[0].init.headers as Record<string, string>)['x-api-key']).toBe('k3y');
    const body = JSON.parse(calls[0].init.body as string);
    expect(body).toMatchObject({
      query: 'playwright agents',
      startPublishedDate: '2026-12-04T06:00:00.000Z',
      contents: { text: { maxCharacters: MAX_TEXT } },
    });
    expect(body).not.toHaveProperty('category');
    expect(JSON.stringify(body)).not.toContain('k3y');
  });

  test('maps results to candidates and skips ones without a URL or text', async () => {
    const { impl } = fakeFetch(200, {
      results: [
        { title: 'T', url: 'https://a.example/x', publishedDate: '2026-12-09T00:00:00.000Z', text: 'body' },
        { title: 'No text', url: 'https://b.example/x' },
        { title: 'No url', text: 'body' },
      ],
    });
    expect(await searchExa('q', new Date(), 'k', impl)).toEqual([
      { title: 'T', url: 'https://a.example/x', publishedDate: '2026-12-09T00:00:00.000Z', text: 'body' },
    ]);
  });

  test('a failed request throws with the status, not the key', async () => {
    const { impl } = fakeFetch(401, { error: 'bad key' });
    await expect(searchExa('q', new Date(), 'k3y', impl)).rejects.toThrow(/Exa search failed: HTTP 401/);
  });

  test('passes blocked domains as excludeDomains when given', async () => {
    const { impl, calls } = fakeFetch(200, { results: [] });
    await searchExa('q', new Date(), 'k', impl, ['newreleases.io', '3chome.net']);
    expect(JSON.parse(calls[0].init.body as string).excludeDomains).toEqual(['newreleases.io', '3chome.net']);
  });

  test('sends no excludeDomains when the list is empty', async () => {
    const { impl, calls } = fakeFetch(200, { results: [] });
    await searchExa('q', new Date(), 'k', impl, []);
    expect(JSON.parse(calls[0].init.body as string)).not.toHaveProperty('excludeDomains');
  });
});
