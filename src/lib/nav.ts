export interface NavItem {
  label: string;
  href: string;
  /** A short tag shown after the label, e.g. what the news is about. */
  tag?: string;
  /** The full name for screen readers when the tag would read oddly after the label. */
  ariaLabel?: string;
  /** Path prefixes that make this tab current; defaults to its href. */
  match?: string[];
}

export const NAV: readonly NavItem[] = [
  { label: 'News', href: '/news', tag: 'AI + QA', ariaLabel: 'News on AI and QA' },
  { label: 'Quality gates', href: '/quality-gates', match: ['/quality-gates', '/test-types'] },
  { label: 'Guides', href: '/guides' },
  { label: 'Test theory', href: '/theory' },
  { label: 'SRE for QA', href: '/sre' },
  { label: 'Audits', href: '/audits' },
  { label: 'Tools radar', href: '/radar' },
];

/** Pages about the site itself, linked from the footer. */
export const FOOTER_NAV: readonly NavItem[] = [
  { label: 'Roadmap', href: '/roadmap' },
  { label: 'About', href: '/about' },
];

/** The tab for a path: an explicit choice (a quality gate guide lives under /guides) wins over the path. */
export function currentTab(path: string, override?: string): string | undefined {
  if (override) return override;
  return NAV.find((n) => (n.match ?? [n.href]).some((p) => path.startsWith(p)))?.href;
}
