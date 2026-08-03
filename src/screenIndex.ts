/**
 * Every screen in the app, in sitemap order.
 *
 * Kept by hand so the dev screen index can show which parts of the sitemap are
 * already built and which are still missing — that is what makes the
 * "is everything linked up?" check possible.
 */
export type ScreenEntry = {
  /** Router path, e.g. "/onboarding". */
  path: string;
  /** Human label as it appears in the sitemap. */
  label: string;
  /** Sitemap grouping. */
  group: string;
  /** Figma node the screen is built from, when there is a design for it. */
  figmaNode?: string;
  /** False while the screen is still a stub. */
  built: boolean;
};

export const screens: ScreenEntry[] = [
  { path: '/', label: 'Inlogscherm', group: 'Toegang', figmaNode: '79:553', built: true },
  { path: '/onboarding', label: 'Onboarding', group: 'Toegang', figmaNode: '81:553', built: false },
  {
    path: '/voorwaarden',
    label: 'Algemene voorwaarden',
    group: 'Toegang',
    figmaNode: '82:553',
    built: false,
  },
  {
    path: '/disclaimer',
    label: 'Disclaimer (pop-up)',
    group: 'Toegang',
    figmaNode: '83:553',
    built: false,
  },

  {
    path: '/(tabs)/dashboard',
    label: 'Home — Dashboard',
    group: 'Tabbladen',
    figmaNode: '90:555',
    built: true,
  },
  { path: '/(tabs)/tips', label: 'Tips', group: 'Tabbladen', built: false },
  { path: '/(tabs)/checkin', label: 'Check in', group: 'Tabbladen', built: false },
  {
    path: '/(tabs)/challenges',
    label: 'Challenges',
    group: 'Tabbladen',
    figmaNode: '70:525',
    built: false,
  },
  {
    path: '/(tabs)/profiel',
    label: 'Profiel',
    group: 'Tabbladen',
    figmaNode: '86:553',
    built: false,
  },

  {
    path: '/quote',
    label: 'Dagelijkse quote',
    group: 'Overig',
    figmaNode: '92:636',
    built: false,
  },
  {
    path: '/weerbericht',
    label: 'Weerbericht vragenlijst',
    group: 'Overig',
    figmaNode: '179:8358',
    built: false,
  },
  {
    path: '/overzicht',
    label: 'Overzichtspagina',
    group: 'Overig',
    figmaNode: '137:1105',
    built: false,
  },
  {
    path: '/instellingen',
    label: 'Instellingen',
    group: 'Overig',
    figmaNode: '85:553',
    built: false,
  },
];

export const groupedScreens = (): { group: string; items: ScreenEntry[] }[] => {
  const order: string[] = [];
  const byGroup = new Map<string, ScreenEntry[]>();

  for (const screen of screens) {
    if (!byGroup.has(screen.group)) {
      byGroup.set(screen.group, []);
      order.push(screen.group);
    }
    byGroup.get(screen.group)!.push(screen);
  }

  return order.map((group) => ({ group, items: byGroup.get(group)! }));
};

export const builtCount = (): { built: number; total: number } => ({
  built: screens.filter((s) => s.built).length,
  total: screens.length,
});
