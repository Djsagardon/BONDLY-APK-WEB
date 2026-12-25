const withBase = (path: string): string => {
  const base = import.meta.env.BASE_URL || './';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  return `${normalizedBase}${path.replace(/^\/+/, '')}`;
};

export const SITE_CONFIG = {
  brandName: 'Mini Match',
  customDomain: 'https://bondly.runs-at.dev',
  hostname: 'bondly.runs-at.dev',
  // Direct self-hosted APK served from public/downloads/mini-match.apk -> dist/downloads/mini-match.apk
  apkDownloadPath: withBase('downloads/mini-match.apk'),
  apkDownloadFilename: 'Mini-Match.apk',
  // Version metadata (verified versionName from Android build config; leave optional fields blank until updated)
  appVersion: '1.1.0',
  releaseInfo: 'Official Mini Match Android build',
  apkFileSize: '',
  lastUpdated: '',
  minAndroidVersion: 'Android 7.0+',
  // Leave blank until a privacy-safe public aggregate JSON endpoint (e.g. './stats.json') is published.
  publicStatsUrl: '',
  // Official contact details — leave blank until supplied by the Mini Match team.
  supportEmail: '',
  supportHours: '',
} as const;

export const BRAND_ASSETS = {
  favicon: withBase('favicon.png'),
  logoDark: withBase('mini-match-logo-dark.png'),
  logoLight: withBase('mini-match-logo-light.png'),
  symbol: withBase('mini-match-symbol.png'),
} as const;

export const GENERATED_IMAGES = {
  heroBackdrop: withBase('src/assets/images/hero_connection_backdrop_1797936075788.jpg'),
  communityMoment: withBase('src/assets/images/editorial_community_moment_1797936075918.jpg'),
  safetyPrivacy: withBase('src/assets/images/editorial_safety_privacy_1797936074981.jpg'),
} as const;
