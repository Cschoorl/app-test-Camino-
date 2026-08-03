/**
 * Every screen in the app, in sitemap order.
 *
 * Kept by hand so the dev screen index can show which parts of the sitemap are
 * already built and which are still missing — that is what makes the
 * "is everything linked up?" check possible.
 */
export type ScreenEntry = {
  /** Router path, e.g. "/onboarding/welcome". */
  path: string;
  /** Human label as it appears in the sitemap. */
  label: string;
  /** Sitemap grouping, e.g. "Onboarding". */
  group: string;
  /** False while the screen is still a placeholder. */
  built: boolean;
};

export const screens: ScreenEntry[] = [
  { path: '/', label: 'Start', group: 'Root', built: true },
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
