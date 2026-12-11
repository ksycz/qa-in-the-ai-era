import { describe, it, expect } from 'vitest';
import { articleToc, LAB_TOC_ITEM } from './toc';

const h = (text: string, depth = 2) => ({ depth, slug: text.toLowerCase().replace(/\s+/g, '-'), text });

describe('articleToc', () => {
  it('keeps only level-2 headings, in order', () => {
    expect(articleToc([h('A'), h('A1', 3), h('B')], '', false)).toEqual([{ id: 'a', text: 'A' }, { id: 'b', text: 'B' }]);
  });
  it('puts the lab box after the heading it sits under in the guide', () => {
    const body = '## A\ntext\n## B\n<LabLinks labs={frontmatter.labs} />\n## C\n';
    expect(articleToc([h('A'), h('B'), h('C')], body, true).map((i) => i.text)).toEqual(['A', 'B', LAB_TOC_ITEM.text, 'C']);
  });
  it('puts the lab box last when the layout adds it at the end', () => {
    expect(articleToc([h('A'), h('B')], '## A\n## B\n', true).map((i) => i.text)).toEqual(['A', 'B', LAB_TOC_ITEM.text]);
  });
  it('leaves the lab box out when the page has no labs', () => {
    expect(articleToc([h('A')], '## A\n<LabLinks labs={frontmatter.labs} />', false).map((i) => i.text)).toEqual(['A']);
  });
  it('ignores "##" lines inside code blocks', () => {
    const body = '## A\n```md\n## not a heading\n```\n<LabLinks />\n## B\n';
    expect(articleToc([h('A'), h('B')], body, true).map((i) => i.text)).toEqual(['A', LAB_TOC_ITEM.text, 'B']);
  });
});
