import type { Candidate } from './run.ts';

/** Page text sent to the model per candidate: enough for a summary, small enough to stay cheap. */
export const MAX_TEXT = 6000;
const RESULTS_PER_QUERY = 8;

type ExaResult = { title?: string | null; url?: string; publishedDate?: string | null; text?: string | null };

/**
 * One Exa search (https://docs.exa.ai/reference/search) for pages published since `since`, with their text.
 * No `category` filter: releases, repositories and papers are some of the best sources.
 */
export async function searchExa(query: string, since: Date, apiKey: string, fetchImpl: typeof fetch = fetch): Promise<Candidate[]> {
  const res = await fetchImpl('https://api.exa.ai/search', {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'x-api-key': apiKey },
    body: JSON.stringify({
      query,
      type: 'auto',
      numResults: RESULTS_PER_QUERY,
      startPublishedDate: since.toISOString(),
      contents: { text: { maxCharacters: MAX_TEXT } },
    }),
    signal: AbortSignal.timeout(60_000),
  });
  if (!res.ok) throw new Error(`Exa search failed: HTTP ${res.status}`);
  const { results = [] } = (await res.json()) as { results?: ExaResult[] };
  return results.flatMap((r) =>
    r.url && r.text ? [{ title: r.title ?? '', url: r.url, publishedDate: r.publishedDate ?? undefined, text: r.text }] : [],
  );
}
