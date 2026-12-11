export interface NavItem {
  label: string;
  href: string;
  /** A short tag shown after the label, e.g. what the news is about. */
  tag?: string;
  /** The full name for screen readers when the tag would read oddly after the label. */
  ariaLabel?: string;
}

export const NAV: readonly NavItem[] = [
  { label: 'News', href: '/news', tag: 'AI + QA', ariaLabel: 'News on AI and QA' },
  { label: 'Guides', href: '/guides' },
  { label: 'Test types', href: '/test-types' },
  { label: 'SRE for QA', href: '/sre' },
  { label: 'Tools radar', href: '/radar' },
];

/** Pages about the site itself, linked from the footer. */
export const FOOTER_NAV: readonly NavItem[] = [
  { label: 'Roadmap', href: '/roadmap' },
  { label: 'About', href: '/about' },
];
