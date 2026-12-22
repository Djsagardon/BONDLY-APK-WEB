export const SITE_CONFIG = {
  brandName: 'Bondly',
  customDomain: 'https://bondly.runs-at.dev',
  hostname: 'bondly.runs-at.dev',
  // Official release download destination (used purely for the download link action, never displayed as raw text)
  latestReleasePageUrl: 'https://github.com/Djsagardon/Deting-/releases/latest',
  latestReleaseApiUrl: 'https://api.github.com/repos/Djsagardon/Deting-/releases/latest',
  appVersion: '1.1.0',
  minAndroidVersion: 'Android 7.0+',
  // Leave blank until a privacy-safe public aggregate JSON endpoint (e.g. '/stats.json') is published.
  // Never reference internal database URLs or project identifiers from client-side code.
  publicStatsUrl: '',
  // Official contact details — leave blank until supplied by the Bondly team.
  supportEmail: '',
  supportHours: '',
  instagramUrl: '',
  facebookUrl: '',
  youtubeUrl: '',
  playStoreUrl: '',
} as const;

export const GENERATED_IMAGES = {
  heroBackdrop: '/src/assets/images/hero_connection_backdrop_1797936075788.jpg',
  communityMoment: '/src/assets/images/editorial_community_moment_1797936075918.jpg',
  safetyPrivacy: '/src/assets/images/editorial_safety_privacy_1797936074981.jpg',
} as const;
