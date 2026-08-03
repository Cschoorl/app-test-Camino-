/**
 * Registry of images and icons exported from Figma.
 *
 * The session that built these screens could not reach Figma's asset CDN
 * (blocked by the environment's egress policy), so the artwork is not in the
 * repo yet. Every screen already reserves the correct box for each asset via
 * <FigmaImage />; dropping the exported file into assets/figma/ and
 * uncommenting its line below is all that is needed to light it up.
 *
 * Export at 3x from Figma, PNG for raster artwork and the hand-drawn icons.
 */
export const figmaAssets: Record<string, number> = {
  // Navigation bar icons (node 70:6858)
  // 'nav/home': require('../../assets/figma/nav-home.png'),
  // 'nav/tips': require('../../assets/figma/nav-tips.png'),
  // 'nav/checkin': require('../../assets/figma/nav-checkin.png'),
  // 'nav/challenges': require('../../assets/figma/nav-challenges.png'),
  // 'nav/profiel': require('../../assets/figma/nav-profiel.png'),
  // Login screen (node 79:553)
  // 'login/gradient-hero': require('../../assets/figma/login-gradient-hero.png'),
};

export const hasAsset = (name: string): boolean => name in figmaAssets;
