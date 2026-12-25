export const SITE_CONFIG = {
  brandName: 'Mini Match',
  customDomain: 'https://bondly.runs-at.dev',
  hostname: 'bondly.runs-at.dev',
  // Direct self-hosted APK served from public/downloads/mini-match.apk -> dist/downloads/mini-match.apk
  apkDownloadPath: '/downloads/mini-match.apk',
  apkDownloadFilename: 'Mini-Match.apk',
  // Version metadata (verified versionName from Android build config; leave optional fields blank until updated)
  appVersion: '1.1.0',
  releaseInfo: 'Official Mini Match Android build',
  apkFileSize: '',
  lastUpdated: '',
  minAndroidVersion: 'Android 7.0+',
  // Leave blank until a privacy-safe public aggregate JSON endpoint (e.g. '/stats.json') is published.
  publicStatsUrl: '',
  // Official contact details — leave blank until supplied by the Mini Match team.
  supportEmail: '',
  supportHours: '',
} as const;

export const GENERATED_IMAGES = {
  heroBackdrop: '/src/assets/images/hero_connection_backdrop_1797936075788.jpg',
  communityMoment: '/src/assets/images/editorial_community_moment_1797936075918.jpg',
  safetyPrivacy: '/src/assets/images/editorial_safety_privacy_1797936074981.jpg',
} as const;
