export type NewsSourceCheck = { ok: true } | { ok: false; reason: string };

/** The registrable part of a host, good enough for "same site": blog.example.com → example.com. */
const site = (host: string) => host.replace(/^www\./, '').split('.').slice(-2).join('.');

/** A news source must open over https and stay on its own site (a redirect elsewhere usually means a dead or parked page). */
export async function checkNewsSource(url: string, fetchImpl: typeof fetch = fetch): Promise<NewsSourceCheck> {
  const from = new URL(url);
  if (from.protocol !== 'https:') return { ok: false, reason: 'not https' };
  let res: Response;
  try {
    res = await fetchImpl(url, {
      redirect: 'follow',
      signal: AbortSignal.timeout(20_000),
      headers: { 'User-Agent': 'Mozilla/5.0 (compatible; qa-in-the-ai-era link check)' },
    });
  } catch (e) {
    return { ok: false, reason: `unreachable: ${(e as Error).message}` };
  }
  if (!res.ok) return { ok: false, reason: `HTTP ${res.status}` };
  const to = new URL(res.url || url);
  if (site(to.hostname) !== site(from.hostname)) return { ok: false, reason: `redirects to another site: ${to.hostname}` };
  return { ok: true };
}
