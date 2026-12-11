import { describe, it, expect } from 'vitest';
import { loadLocalSnippet, SnippetNotFoundError } from './snippets';

describe('loadLocalSnippet', () => {
  it('loads a line range from snippets/', async () => {
    expect(await loadLocalSnippet('__fixtures__/hello.ts', '1-2')).toBe('export const a = 1;\nexport const b = 2;');
  });
  it('loads a whole file without the trailing newline', async () => {
    expect(await loadLocalSnippet('__fixtures__/hello.ts')).toMatch(/c = 3;$/);
  });
  it('rejects paths that leave snippets/', async () => {
    await expect(loadLocalSnippet('../package.json')).rejects.toThrow(/outside snippets/);
  });
  it('names the missing file', async () => {
    await expect(loadLocalSnippet('nope/missing.ts')).rejects.toThrow(SnippetNotFoundError);
    await expect(loadLocalSnippet('nope/missing.ts')).rejects.toThrow(/nope\/missing\.ts/);
  });
});
