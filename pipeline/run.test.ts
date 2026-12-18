import { describe, expect, test } from 'vitest';
import type { Assessment, Candidate, PipelineDeps } from './run.ts';
import { runPipeline } from './run.ts';

const now = new Date('2026-12-11T06:00:00Z');
const cand = (n: number, extra: Partial<Candidate> = {}): Candidate => ({
  title: `Story number ${n} about testing agents`,
  url: `https://site${n}.example/post`,
  publishedDate: '2026-12-09T10:00:00.000Z',
  text: `Page text ${n}`,
  ...extra,
});
const good = (score = 4): Assessment => ({
  relevance: score,
  category: 'agents',
  title: 'A headline',
  summary: 'Two sentences from the page.',
  reason: 'Relevant to QA leads.',
  sourceType: 'official',
});

function deps(over: Partial<PipelineDeps> = {}): PipelineDeps {
  return {
    queries: ['q'],
    seen: {},
    existingUrls: [],
    now,
    search: async () => [cand(1)],
    assess: async () => good(),
    checkSource: async () => ({ ok: true }),
    ...over,
  };
}

describe('runPipeline', () => {
  test('a relevant, reachable, dated candidate becomes an item with url, source and date from the search', async () => {
    const r = await runPipeline(deps({ search: async () => [cand(1, { url: 'https://www.github.com/a/b/releases?utm_source=x' })] }));
    expect(r.items).toEqual([
      expect.objectContaining({ url: 'https://www.github.com/a/b/releases?utm_source=x', source: 'github.com/a/b', date: '2026-12-09', score: 4, title: 'A headline' }),
    ]);
    expect(Object.keys(r.seen)).toEqual(['https://github.com/a/b/releases']);
    expect(r.seen['https://github.com/a/b/releases']).toBe('2026-12-11');
  });

  test('skips URLs already seen or already published, without calling the model', async () => {
    let calls = 0;
    const r = await runPipeline(
      deps({
        seen: { 'https://site1.example/post': '2026-12-01' },
        existingUrls: ['https://www.site2.example/post/'],
        search: async () => [cand(1), cand(2)],
        assess: async () => (calls++, good()),
      }),
    );
    expect(r.items).toEqual([]);
    expect(calls).toBe(0);
  });

  test('skips aliases of published and pending arXiv papers before source checks or model calls', async () => {
    const checked: string[] = [];
    const assessed: string[] = [];
    const r = await runPipeline(deps({
      existingUrls: ['https://arxiv.org/html/2612.22284v1', 'https://arxiv.org/html/2612.23840', 'https://arxiv.org/pdf/2603.23443'],
      search: async () => [
        cand(1, { url: 'https://arxiv.org/pdf/2612.22284v1.pdf' }),
        cand(2, { url: 'https://arxiv.org/abs/2612.23840' }),
        cand(3, { url: 'https://www.alphaxiv.org/abs/2603.23443v2' }),
        cand(4, { url: 'https://doi.org/10.48550/arXiv.2612.22284' }),
        cand(5, { url: 'https://example.org/abs/2612.22284' }),
        cand(6, { url: 'https://arxiv.org/abs/2612.22285' }),
      ],
      checkSource: async (url) => (checked.push(url), { ok: true }),
      assess: async (c) => (assessed.push(c.url), good()),
    }));
    const expected = ['https://example.org/abs/2612.22284', 'https://arxiv.org/abs/2612.22285'];
    expect(checked).toEqual(expected);
    expect(assessed).toEqual(expected);
    expect(r.items.map((i) => i.url)).toEqual(expected);
    expect(r.report).toContain('4 already published or pending');
  });

  test('scores one copy of a paper, the abstract page when it opens, and remembers every copy', async () => {
    const pdf = 'https://arxiv.org/pdf/2612.22284';
    const html = 'https://arxiv.org/html/2612.22284v1';
    const abs = 'https://arxiv.org/abs/2612.22284';
    const assessed: string[] = [];
    const r = await runPipeline(deps({
      search: async () => [pdf, html, abs].map((url) => cand(1, { url })),
      assess: async (c) => (assessed.push(c.url), good()),
    }));
    expect(assessed).toEqual([abs]);
    expect(r.items.map((i) => i.url)).toEqual([abs]);
    expect(Object.keys(r.seen).sort()).toEqual([abs, html, pdf, 'arxiv:2612.22284'].sort());
    expect(r.report).toContain('2 extra copies in this run');
  });

  test('a broken or previously seen copy does not hide a working copy with the same title', async () => {
    const broken = 'https://arxiv.org/abs/2612.22284';
    const previouslySeen = 'https://www.alphaxiv.org/abs/2612.22284';
    const working = 'https://arxiv.org/pdf/2612.22284v1.pdf';
    const assessed: string[] = [];
    const r = await runPipeline(deps({
      seen: { 'https://alphaxiv.org/abs/2612.22284': '2026-12-10' },
      search: async () => [broken, previouslySeen, working].map((url) => cand(1, { url })),
      checkSource: async (url) => url === broken ? { ok: false, reason: 'HTTP 503' } : { ok: true },
      assess: async (c) => (assessed.push(c.url), good()),
    }));
    expect(assessed).toEqual([working]);
    expect(r.items.map((i) => i.url)).toEqual([working]);
    expect(r.report).toContain('HTTP 503');
    expect(r.report).toContain('Source down: 0.');
  });

  test('when no copy of a paper opens, nothing is remembered, so the next run tries again', async () => {
    const r = await runPipeline(deps({
      search: async () => ['https://arxiv.org/abs/2612.22284', 'https://arxiv.org/pdf/2612.22284'].map((url) => cand(1, { url })),
      checkSource: async () => ({ ok: false, reason: 'HTTP 503' }),
    }));
    expect(r.items).toEqual([]);
    expect(r.seen).toEqual({});
    expect(r.report).toContain('Source down: 1.');
  });

  test('a copy without a usable date is passed over for a dated copy of the same paper', async () => {
    const undated = 'https://arxiv.org/abs/2612.22284';
    const dated = 'https://arxiv.org/pdf/2612.22284';
    const r = await runPipeline(deps({
      search: async () => [cand(1, { url: undated, publishedDate: undefined }), cand(1, { url: dated })],
    }));
    expect(r.items.map((i) => i.url)).toEqual([dated]);
    expect(r.report).toContain('No usable date: 0.');
  });

  test('a paper removed in review does not come back through another copy', async () => {
    const first = await runPipeline(deps({ search: async () => [cand(1, { url: 'https://arxiv.org/abs/2612.22284' })] }));
    expect(first.items).toHaveLength(1);
    let calls = 0;
    // The reviewer deleted the item, so it is in neither the published nor the pending list.
    const second = await runPipeline(deps({
      seen: first.seen,
      existingUrls: [],
      search: async () => ['https://arxiv.org/pdf/2612.22284', 'https://huggingface.co/papers/2612.22284'].map((url) => cand(1, { url })),
      assess: async () => (calls++, good()),
    }));
    expect(calls).toBe(0);
    expect(second.items).toEqual([]);
    expect(second.report).toContain('2 decided on an earlier run');
  });

  test('a paper scored low is not scored again through another copy on a later run', async () => {
    let calls = 0;
    const assess = async () => (calls++, good(1));
    const first = await runPipeline(deps({ search: async () => [cand(1, { url: 'https://arxiv.org/abs/2612.22284' })], assess }));
    await runPipeline(deps({ seen: first.seen, search: async () => [cand(1, { url: 'https://arxiv.org/html/2612.22284v2' })], assess }));
    expect(calls).toBe(1);
  });

  test('a post about the paper, with the same title, is remembered with the paper', async () => {
    const blog = 'https://blog.example/about-the-paper';
    const abs = 'https://arxiv.org/abs/2612.22284';
    const hits = ['https://arxiv.org/pdf/2612.22284', blog, abs].map((url) => cand(1, { url }));
    const first = await runPipeline(deps({ search: async () => hits }));
    expect(first.items.map((i) => i.url)).toEqual([abs]);
    let calls = 0;
    const second = await runPipeline(deps({ seen: first.seen, existingUrls: [abs], search: async () => hits, assess: async () => (calls++, good()) }));
    expect(calls).toBe(0);
    expect(second.items).toEqual([]);
  });

  test('copies of one paper take one review slot and one model call, and distinct paper IDs stay apart', async () => {
    const pdf = 'https://arxiv.org/pdf/2612.22284';
    const abs = 'https://arxiv.org/abs/2612.22284v2';
    const distinct = 'https://arxiv.org/abs/2612.23840';
    const others = Array.from({ length: 8 }, (_, i) => cand(i + 10, { title: `Unrelated topic ${i} ${'xyz'.repeat(i + 1)}` }));
    let calls = 0;
    const r = await runPipeline(deps({
      search: async () => [cand(1, { url: pdf }), cand(1, { url: abs }), cand(1, { url: distinct }), ...others],
      assess: async () => (calls++, good()),
    }));
    expect(calls).toBe(10);
    expect(r.items.map((i) => i.url)).toEqual([abs, distinct, ...others.map((c) => c.url)]);
    expect(r.report).toContain('1 extra copy in this run');
    expect(r.report).toContain('Over the limit of 10: 0');
  });

  test('keeps one of two candidates with the same URL or a near-identical title', async () => {
    const r = await runPipeline(
      deps({
        queries: ['a', 'b'],
        search: async (q) => (q === 'a' ? [cand(1), cand(2)] : [cand(1, { url: 'https://site1.example/post/#x' }), cand(3, { title: 'Story number 2 about testing agents!' })]),
      }),
    );
    expect(r.items.map((i) => i.url)).toEqual(['https://site1.example/post', 'https://site2.example/post']);
  });

  test('drops a candidate with no publication date and remembers it, never inventing a date', async () => {
    const r = await runPipeline(deps({ search: async () => [cand(1, { publishedDate: undefined })] }));
    expect(r.items).toEqual([]);
    expect(r.seen).toHaveProperty(['https://site1.example/post']);
  });

  test('a source that does not open is not written and not remembered, so tomorrow can retry it', async () => {
    let calls = 0;
    const r = await runPipeline(deps({ checkSource: async () => ({ ok: false, reason: 'HTTP 503' }), assess: async () => (calls++, good()) }));
    expect(r.items).toEqual([]);
    expect(r.seen).toEqual({});
    expect(calls).toBe(0);
    expect(r.report).toContain('HTTP 503');
  });

  test('below relevance 4 is rejected and remembered', async () => {
    const r = await runPipeline(deps({ assess: async () => good(3) }));
    expect(r.items).toEqual([]);
    expect(r.seen).toHaveProperty(['https://site1.example/post']);
  });

  test('a refusal or model error is not remembered, and one failing query does not stop the run', async () => {
    const r = await runPipeline(
      deps({
        queries: ['broken', 'ok'],
        search: async (q) => {
          if (q === 'broken') throw new Error('Exa 500');
          return [cand(1), cand(2)];
        },
        assess: async (c) => {
          if (c.url.includes('site1')) return null;
          throw new Error('overloaded');
        },
      }),
    );
    expect(r.items).toEqual([]);
    expect(r.seen).toEqual({});
    expect(r.report).toContain('Exa 500');
  });

  test('takes at most 10, highest score first; the rest stay unseen for the next run', async () => {
    const many = Array.from({ length: 13 }, (_, i) => cand(i, { title: `Unique headline ${'xyz'.repeat(i + 1)} ${i}` }));
    const r = await runPipeline(deps({ search: async () => many, assess: async (c) => good(c.url.includes('site12') ? 5 : 4) }));
    expect(r.items).toHaveLength(10);
    expect(r.items[0].url).toBe('https://site12.example/post');
    expect(Object.keys(r.seen)).toHaveLength(10);
  });

  test('ignores a publication date in the future or older than 7 days', async () => {
    const r = await runPipeline(
      deps({
        search: async () => [cand(1, { publishedDate: '2026-12-20T00:00:00Z' }), cand(2, { publishedDate: '2026-11-01T00:00:00Z' })],
      }),
    );
    expect(r.items).toEqual([]);
  });

  test('the report lists each new item with its score, reason and link', async () => {
    const r = await runPipeline(deps());
    expect(r.report).toContain('A headline');
    expect(r.report).toContain('Relevant to QA leads.');
    expect(r.report).toContain('https://site1.example/post');
  });

  test('counts failed searches, so a run where every search failed can be reported as broken', async () => {
    const r = await runPipeline(deps({ queries: ['a', 'b'], search: async () => { throw new Error('HTTP 401'); } }));
    expect(r.failedSearches).toBe(2);
    expect((await runPipeline(deps())).failedSearches).toBe(0);
  });

  test('a near-duplicate URL is remembered with the story it duplicates, so it does not come back tomorrow', async () => {
    const twin = cand(2, { title: 'Story number 1 about testing agents' });
    const r = await runPipeline(deps({ search: async () => [cand(1), twin] }));
    expect(Object.keys(r.seen).sort()).toEqual(['https://site1.example/post', 'https://site2.example/post']);
  });

  test('counts model failures, so a run where every assessment failed can be reported as broken', async () => {
    const r = await runPipeline(deps({ search: async () => [cand(1), cand(2, { title: 'Other' })], assess: async () => { throw new Error('401'); } }));
    expect(r.assessed).toBe(2);
    expect(r.failedAssessments).toBe(2);
  });

  test('asks the model about at most 25 candidates per run; the rest stay unseen', async () => {
    const many = Array.from({ length: 45 }, (_, i) => cand(i, { title: `Headline ${'q'.repeat(i + 1)}` }));
    let calls = 0;
    const r = await runPipeline(deps({ search: async () => many, assess: async () => (calls++, good(3)) }));
    expect(calls).toBe(25);
    expect(Object.keys(r.seen)).toHaveLength(25);
  });

  test('a date that is not a plain ISO date is treated as no date', async () => {
    const r = await runPipeline(deps({ search: async () => [cand(1, { publishedDate: '../2026-12-09' }), cand(2, { title: 'Two', publishedDate: '2026/12/09' })] }));
    expect(r.items).toEqual([]);
  });

  test('page-written text in the report cannot @mention people or embed images', async () => {
    const r = await runPipeline(deps({ assess: async () => ({ ...good(), title: 'Hi @ksycz ![x](https://evil.example/p.png)', reason: 'cc @org/team' }) }));
    expect(r.report).not.toMatch(/(^|[^\w])@\w/);
    expect(r.report).not.toContain('![');
  });

  test('an undated copy does not hide a dated copy of the same story', async () => {
    const undated = cand(1, { publishedDate: undefined });
    const dated = cand(2, { title: 'Story number 1 about testing agents' });
    const first = await runPipeline(deps({ search: async () => [undated, dated] }));
    expect(first.seen).not.toHaveProperty(['https://site2.example/post']);
    const second = await runPipeline(deps({ seen: first.seen, search: async () => [undated, dated] }));
    expect(second.items.map((i) => i.url)).toEqual(['https://site2.example/post']);
  });

  test('an aggregator copy judged "other" does not hide the official page of the same story', async () => {
    const copy = cand(1, { url: 'https://aggregator.example/x' });
    const official = cand(2, { title: 'Story number 1 about testing agents', url: 'https://github.com/a/b/releases/tag/v1' });
    const assess = async (c: Candidate) => ({ ...good(), sourceType: c.url.includes('aggregator') ? ('other' as const) : ('official' as const) });
    const first = await runPipeline(deps({ search: async () => [copy, official], assess }));
    expect(first.seen).not.toHaveProperty(['https://github.com/a/b/releases/tag/v1']);
    const second = await runPipeline(deps({ seen: first.seen, search: async () => [copy, official], assess }));
    expect(second.items.map((i) => i.url)).toEqual(['https://github.com/a/b/releases/tag/v1']);
  });

  test('counts API errors (failed searches and model calls that threw), not refusals', async () => {
    const r = await runPipeline(
      deps({
        queries: ['a', 'b'],
        search: async (q) => {
          if (q === 'a') throw new Error('Exa 500');
          return [cand(1), cand(2, { title: 'Other' })];
        },
        assess: async (c) => {
          if (c.url.includes('site1')) return null;
          throw new Error('529');
        },
      }),
    );
    expect(r.apiErrors).toBe(2);
  });

  test('a source judged "other" is rejected whatever its score, remembered, and listed in the report', async () => {
    const r = await runPipeline(deps({ assess: async () => ({ ...good(5), sourceType: 'other' }) }));
    expect(r.items).toEqual([]);
    expect(r.seen['https://site1.example/post']).toBe('2026-12-11');
    expect(r.report).toMatch(/Dropped[\s\S]*https:\/\/site1\.example\/post[\s\S]*unreliable source\)/i);
  });

  test('results from a blocked domain or its subdomains never reach the model and are listed in the report', async () => {
    let calls = 0;
    const r = await runPipeline(
      deps({
        blocked: ['newreleases.io'],
        search: async () => [cand(1, { url: 'https://newreleases.io/project/x' }), cand(2, { url: 'https://www.newreleases.io/y', title: 'Other story entirely' }), cand(3, { url: 'https://notnewreleases.io/z', title: 'A third unrelated thing' })],
        assess: async () => (calls++, good()),
      }),
    );
    expect(calls).toBe(1);
    expect(r.items.map((i) => i.url)).toEqual(['https://notnewreleases.io/z']);
    expect(r.report).toMatch(/https:\/\/newreleases\.io\/project\/x \(blocked domain\)/);
    expect(r.report).toMatch(/https:\/\/www\.newreleases\.io\/y \(blocked domain\)/);
  });

  test('the report shows each kept item\'s source type', async () => {
    const r = await runPipeline(deps({ assess: async () => ({ ...good(), sourceType: 'research' }) }));
    expect(r.report).toMatch(/agents, 4\/5, research source/);
  });
});
