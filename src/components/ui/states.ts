export type State = 'pass' | 'fail' | 'flaky' | 'info';
export const GLYPH: Record<State, string> = { pass: '✓', fail: '✗', flaky: '●', info: '●' };
