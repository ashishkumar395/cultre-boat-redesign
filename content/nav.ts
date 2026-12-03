export type NavItem = {
  label: string;
  href: string;
};

// Only pages we have rebuilt. Other sections of the original site are added
// here once their real URLs are confirmed.
export const NAV_ITEMS: NavItem[] = [
  { label: 'Design', href: '/design' },
  { label: 'PR', href: '/pr' },
];
