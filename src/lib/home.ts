import { isVisible } from './links';
import type { State } from '../components/ui/states';

type Statused = { data: { status: 'published' | 'draft' } };
type Dated = { data: { date: Date } };
type Env = Record<string, string | undefined>;

export interface HomeStats {
  guides: number;
  testTypes: number;
  newsLine: { state: Extract<State, 'flaky' | 'info'>; text: string };
}

const DAY = 86_400_000;
const utcDay = (d: Date) => Math.floor(d.getTime() / DAY);

export function homeStats(guides: Statused[], testTypes: Statused[], news: Dated[], today: Date, env: Env = process.env): HomeStats {
  const count = (xs: Statused[]) => xs.filter((x) => isVisible(x.data, env)).length;
  let newsLine: HomeStats['newsLine'] = { state: 'info', text: 'no news yet' };
  if (news.length) {
    const newest = Math.max(...news.map((n) => utcDay(n.data.date)));
    const days = utcDay(today) - newest;
    newsLine = { state: 'flaky', text: days <= 0 ? 'news updated today' : `news updated ${days}d ago` };
  }
  return { guides: count(guides), testTypes: count(testTypes), newsLine };
}

/** "1 guide", "2 guides", "0 guides". */
export function countLabel(n: number, one: string, many: string): string {
  return `${n} ${n === 1 ? one : many}`;
}
