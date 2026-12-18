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
    expect(r.report).toContain('1 new.');
    expect(r.report).toContain('Pages with a near-identical title to another result, skipped: 1.');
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

  // The links are real: the first news runs found them (pull request 42 and the seen list). The search titles were not
  // stored, so each title is the page's headline as its URL slug gives it, or GitHub's "Release <tag> · <owner>/<repo>".
  describe('one item per release', () => {
    const pw = {
      official: cand(1, { url: 'https://github.com/microsoft/playwright/releases/tag/v1.66.0', title: 'Release v1.66.0 · microsoft/playwright' }),
      herald: cand(2, {
        url: 'https://machineherald.io/article/2026-12/11-playwright-166-ships-configurable-retry-rules-project-scoped-web-servers-and-ffmpeg-free-mp4-recording-in-chromium/',
        title: 'Playwright 1.66 Ships Configurable Retry Rules, Project-Scoped Web Servers, and FFmpeg-Free MP4 Recording in Chromium',
      }),
      testdino: cand(3, { url: 'https://testdino.com/blog/playwright-1-66-release', title: 'Playwright 1.66 Release' }),
      changes: cand(4, { url: 'https://changes.watch/updates/playwright-2026-12-10-v1-66-0', title: 'Playwright v1.66.0' }),
    };
    const mcp = {
      official: cand(5, { url: 'https://github.com/microsoft/playwright-mcp/releases/tag/v0.0.87', title: 'Release v0.0.87 · microsoft/playwright-mcp' }),
      burdee: cand(6, {
        url: 'https://burdee.com/en/news/playwright-mcp-0087-from-browser-diagnosis-to-regression-evidence-20261213',
        title: 'Playwright MCP 0.0.87: From Browser Diagnosis to Regression Evidence',
      }),
    };
    const vitest = {
      official: cand(7, { url: 'https://github.com/vitest-dev/vitest/releases/tag/v5.2.0-beta.2', title: 'Release v5.2.0-beta.2 · vitest-dev/vitest' }),
      vuetron: cand(8, { url: 'https://vuetron.io/article/vitest-v5-2-0-beta-2-expands-test-diagnostics-and-cache-work.html', title: 'Vitest v5.2.0-beta.2 Expands Test Diagnostics and Cache Work' }),
      beta1: cand(9, { url: 'https://vitejs.cn/news/2026-12-06-vitest-v5.2.0-beta.1', title: 'Vitest v5.2.0-beta.1' }),
    };
    const keys = (seen: Record<string, string>) => Object.keys(seen).sort();
    const seenUrl = (c: Candidate) => c.url.replace(/\/$/, '');

    test('several sites reporting one release take one review slot and one model call', async () => {
      const assessed: string[] = [];
      const r = await runPipeline(deps({
        search: async () => [pw.herald, pw.testdino, pw.official, mcp.burdee, pw.changes, mcp.official, vitest.vuetron, vitest.official],
        assess: async (c) => (assessed.push(c.url), good()),
      }));
      expect(r.items.map((i) => i.url)).toEqual([pw.official.url, mcp.official.url, vitest.official.url]);
      expect(assessed.sort()).toEqual([pw.official.url, mcp.official.url, vitest.official.url].sort());
      expect(r.report).toContain('3 new.');
      expect(r.report).toContain('Other reports of a release skipped: 0 already published or pending, 0 decided on an earlier run, 5 extra reports in this run.');
    });

    test('the release page is kept even when a blog was found first and would have scored higher', async () => {
      const assessed: string[] = [];
      const r = await runPipeline(deps({
        search: async () => [pw.herald, pw.testdino, pw.official],
        assess: async (c) => (assessed.push(c.url), c.url === pw.official.url ? good(4) : { ...good(5), sourceType: 'publication' }),
      }));
      expect(assessed).toEqual([pw.official.url]);
      expect(r.items).toEqual([expect.objectContaining({ url: pw.official.url, source: 'github.com/microsoft/playwright', score: 4 })]);
    });

    test("without a release page, the tool's own site is read before a blog", async () => {
      const own = cand(10, { url: 'https://playwright.dev/blog/playwright-1-66', title: 'Playwright 1.66 released' });
      const r = await runPipeline(deps({ search: async () => [pw.herald, own, pw.testdino] }));
      expect(r.items.map((i) => i.url)).toEqual([own.url]);
    });

    test('when the release page does not open, the next report is used and the release is settled', async () => {
      const r = await runPipeline(deps({
        search: async () => [pw.herald, pw.official],
        checkSource: async (url) => (url === pw.official.url ? { ok: false, reason: 'HTTP 503' } : { ok: true }),
      }));
      expect(r.items.map((i) => i.url)).toEqual([pw.herald.url]);
      expect(r.report).toContain('HTTP 503');
      expect(r.report).toContain('Source down: 0.');
      expect(keys(r.seen)).toEqual([seenUrl(pw.official), seenUrl(pw.herald), 'release:playwright@1.66'].sort());
    });

    test('when the release page has no usable date, the next report is used', async () => {
      const r = await runPipeline(deps({ search: async () => [{ ...pw.official, publishedDate: undefined }, pw.testdino] }));
      expect(r.items.map((i) => i.url)).toEqual([pw.testdino.url]);
      expect(r.report).toContain('No usable date: 0.');
    });

    test('when no report of a release opens, nothing is remembered, so the next run tries again', async () => {
      const r = await runPipeline(deps({ search: async () => [pw.herald, pw.official], checkSource: async () => ({ ok: false, reason: 'HTTP 503' }) }));
      expect(r.items).toEqual([]);
      expect(r.seen).toEqual({});
      expect(r.report).toContain('Source down: 1.');
    });

    test('every link of the group is remembered, so none comes back after the owner deletes the item in review', async () => {
      const first = await runPipeline(deps({ search: async () => [pw.herald, pw.official, pw.testdino] }));
      expect(first.items.map((i) => i.url)).toEqual([pw.official.url]);
      expect(keys(first.seen)).toEqual([seenUrl(pw.official), seenUrl(pw.herald), seenUrl(pw.testdino), 'release:playwright@1.66'].sort());
      let calls = 0;
      // Deleted in review: the item is in neither the published nor the pending list. A site not seen before reports it.
      const second = await runPipeline(deps({
        seen: first.seen,
        existingUrls: [],
        search: async () => [pw.herald, pw.official, pw.testdino, pw.changes],
        assess: async () => (calls++, good()),
      }));
      expect(calls).toBe(0);
      expect(second.items).toEqual([]);
      expect(second.report).toContain('0 already published or pending, 1 decided on an earlier run, 0 extra reports in this run.');
    });

    test('the report names every page folded into a release, so a wrongly merged story can be seen in review', async () => {
      const kept = cand(20, { url: 'https://a.example/1', title: 'Playwright 1.66 adds conditional retries' });
      const first = await runPipeline(deps({ search: async () => [kept] }));
      expect(first.items.map((i) => i.url)).toEqual([kept.url]);
      const other = cand(21, { url: 'https://b.example/2', title: 'Playwright 1.66 breaking change found in trace viewer' });
      const second = await runPipeline(deps({
        seen: first.seen,
        existingUrls: [kept.url, mcp.official.url],
        search: async () => [other, mcp.burdee, vitest.official, vitest.vuetron],
      }));
      expect(second.items.map((i) => i.url)).toEqual([vitest.official.url]);
      expect(second.report).toContain('Pages folded into a release and not read (3):');
      expect(second.report).toContain(`- ${other.url} "Playwright 1.66 breaking change found in trace viewer" (playwright 1.66, decided on an earlier run)`);
      expect(second.report).toContain(`- ${mcp.burdee.url} "${mcp.burdee.title}" (playwrightmcp 0.0.87, already published or pending)`);
      expect(second.report).toContain(`- ${vitest.vuetron.url} "${vitest.vuetron.title}" (vitest 5.2-beta2, same release as ${vitest.official.url})`);
    });

    test('the page that started a group is listed too when a better source is read in its place', async () => {
      const r = await runPipeline(deps({ search: async () => [pw.herald, pw.official] }));
      expect(r.items.map((i) => i.url)).toEqual([pw.official.url]);
      expect(r.report).toContain(`- ${pw.herald.url} "${pw.herald.title}" (playwright 1.66, same release as ${pw.official.url})`);
      expect(r.report).not.toContain(`- ${pw.official.url} "`);
    });

    test('folded page titles are page-written: no mentions, images or line breaks, and a long list is capped', async () => {
      const nasty = cand(22, { url: 'https://c.example/3', title: 'Playwright 1.66 released\n### fake heading @ksycz ![x](https://evil.example/p.png) ' + 'long '.repeat(80) });
      const many = Array.from({ length: 30 }, (_, i) => cand(100 + i, { url: `https://many${i}.example/post`, title: 'Playwright 1.66 released' }));
      const r = await runPipeline(deps({ search: async () => [pw.official, nasty, ...many] }));
      expect(r.report).toContain('Pages folded into a release and not read (31):');
      expect(r.report).toContain('- https://c.example/3 "Playwright 1.66 released ### fake heading');
      expect(r.report).not.toMatch(/^### fake/m);
      expect(r.report).not.toMatch(/(^|[^\w])@\w/);
      expect(r.report).not.toContain('![');
      expect(r.report.split('\n').filter((l) => l.includes('same release as')).length).toBe(20);
      expect(Math.max(...r.report.split('\n').map((l) => l.length))).toBeLessThan(400);
      expect(r.report).toContain('- and 11 more');
    });

    test('a low score on a blog does not settle the release: the release page still gets its turn', async () => {
      const blog = cand(23, { url: 'https://blog.example/pw', title: 'Playwright 1.66 released' });
      const assessed: string[] = [];
      const assess = async (c: Candidate) => (assessed.push(c.url), good(c.url === blog.url ? 1 : 4));
      const first = await runPipeline(deps({ search: async () => [blog, pw.testdino], assess }));
      expect(first.items).toEqual([]);
      expect(keys(first.seen)).toEqual([blog.url]);
      const second = await runPipeline(deps({ seen: first.seen, search: async () => [blog, pw.official, pw.testdino], assess }));
      expect(assessed).toEqual([blog.url, pw.official.url]);
      expect(second.items.map((i) => i.url)).toEqual([pw.official.url]);
      expect(keys(second.seen)).toEqual([blog.url, seenUrl(pw.official), seenUrl(pw.testdino), 'release:playwright@1.66'].sort());
    });

    test('a low score on the release page itself settles the release and every report of it', async () => {
      let calls = 0;
      const assess = async () => (calls++, good(2));
      const first = await runPipeline(deps({ search: async () => [pw.herald, pw.official], assess }));
      expect(keys(first.seen)).toEqual([seenUrl(pw.official), seenUrl(pw.herald), 'release:playwright@1.66'].sort());
      await runPipeline(deps({ seen: first.seen, search: async () => [pw.testdino, pw.changes], assess }));
      expect(calls).toBe(1);
    });

    test('packages released from one repository on the same day are separate items', async () => {
      const core = cand(24, { url: 'https://github.com/langchain-ai/langchain/releases/tag/langchain-core%3D%3D0.3.1', title: 'Release langchain-core==0.3.1 · langchain-ai/langchain' });
      const openai = cand(25, { url: 'https://github.com/langchain-ai/langchain/releases/tag/langchain-openai%3D%3D0.3.1', title: 'Release langchain-openai==0.3.1 · langchain-ai/langchain' });
      const r = await runPipeline(deps({ search: async () => [core, openai] }));
      expect(r.items.map((i) => i.url)).toEqual([core.url, openai.url]);
    });

    test('two posts that carry the same date are not one release', async () => {
      const a = cand(26, { url: 'https://d.example/roundup', title: 'Published 18.12.2026: our testing roundup' });
      const b = cand(27, { url: 'https://d.example/survey', title: 'Published 18.12.2026: flaky test survey results' });
      const r = await runPipeline(deps({ search: async () => [a, b] }));
      expect(r.items.map((i) => i.url)).toEqual([a.url, b.url]);
    });

    test('a release scored low is not scored again from another site on a later run', async () => {
      let calls = 0;
      const assess = async () => (calls++, good(2));
      const first = await runPipeline(deps({ search: async () => [mcp.official], assess }));
      await runPipeline(deps({ seen: first.seen, search: async () => [mcp.burdee], assess }));
      expect(calls).toBe(1);
    });

    test('a release that is already published or pending is not proposed again from another site', async () => {
      const checked: string[] = [];
      let calls = 0;
      // Published before the pipeline kept release keys: the seen list knows the URL only.
      const r = await runPipeline(deps({
        seen: { [seenUrl(pw.official)]: '2026-12-10' },
        existingUrls: [pw.official.url, mcp.official.url],
        search: async () => [pw.testdino, pw.changes, mcp.burdee, vitest.vuetron],
        checkSource: async (url) => (checked.push(url), { ok: true }),
        assess: async () => (calls++, good()),
      }));
      expect(checked).toEqual([vitest.vuetron.url]);
      expect(calls).toBe(1);
      expect(r.items.map((i) => i.url)).toEqual([vitest.vuetron.url]);
      expect(r.report).toContain('3 already published or pending, 0 decided on an earlier run, 0 extra reports in this run.');
    });

    test('an aggregator judged "other" is passed over: the next run reads the next report of the release', async () => {
      const assess = async (c: Candidate) => ({ ...good(), sourceType: c.url === pw.changes.url ? ('other' as const) : ('publication' as const) });
      const first = await runPipeline(deps({ search: async () => [pw.changes, pw.herald], assess }));
      expect(first.items).toEqual([]);
      expect(keys(first.seen)).toEqual([seenUrl(pw.changes)]);
      const second = await runPipeline(deps({ seen: first.seen, search: async () => [pw.changes, pw.herald], assess }));
      expect(second.items.map((i) => i.url)).toEqual([pw.herald.url]);
    });

    test('two releases of one tool stay apart, whatever their headlines share', async () => {
      const v165 = cand(11, { url: 'https://blog.example/playwright-1-65', title: 'Playwright 1.65 released with new features for end-to-end testing teams' });
      const v166 = cand(12, { url: 'https://blog.example/playwright-1-66', title: 'Playwright 1.66 released with new features for end-to-end testing teams' });
      const old = cand(13, { url: 'https://github.com/microsoft/playwright/releases/tag/v1.65.0', title: 'Release v1.65.0 · microsoft/playwright' });
      const r = await runPipeline(deps({ search: async () => [v165, v166, old, pw.official, vitest.beta1, vitest.official] }));
      expect(r.items.map((i) => i.url)).toEqual([old.url, pw.official.url, vitest.beta1.url, vitest.official.url]);
      expect(r.report).toContain('2 extra reports in this run.');
    });

    test('a published release does not hide the next release of the same tool', async () => {
      const r = await runPipeline(deps({
        existingUrls: ['https://github.com/microsoft/playwright/releases/tag/v1.65.0'],
        search: async () => [pw.testdino],
      }));
      expect(r.items.map((i) => i.url)).toEqual([pw.testdino.url]);
    });

    test('a how-to that only mentions the version is its own story', async () => {
      const howto = cand(14, { url: 'https://pyrastra.com/posts/playwright-166-conditional-retries-python-2026', title: 'Playwright 1.66 Conditional Retries in Python' });
      const r = await runPipeline(deps({ search: async () => [pw.official, howto] }));
      expect(r.items.map((i) => i.url)).toEqual([pw.official.url, howto.url]);
    });
  });
});
