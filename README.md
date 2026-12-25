# Mini Match Official Website

Official single-page website for **Mini Match**, automatically built and published via GitHub Actions and GitHub Pages to `https://bondly.runs-at.dev`.

## Uploading the Signed Release APK

Upload your signed production Android APK to:

```text
public/downloads/mini-match.apk
```

Vite copies `public/` directly into `dist/`, so the published download URL is always:

```text
https://bondly.runs-at.dev/downloads/mini-match.apk
```

The **Install Mini Match** buttons trigger a direct download saved as `Mini-Match.apk` and automatically read the APK file size and last modified date when served. You can also update `appVersion`, `releaseInfo`, `apkFileSize`, and `lastUpdated` in `src/config/siteConfig.ts`.

## Replacing or Updating Brand Assets

Official Mini Match assets currently live in `public/`:
- `public/mini-match-logo-dark.png` (dark theme wordmark)
- `public/mini-match-logo-light.png` (light theme wordmark)
- `public/mini-match-symbol.png` (transparent mark)
- `public/favicon.png` (app icon & browser tab icon)

## Automatic Build & Publishing

Every push to `main` triggers `.github/workflows/deploy-pages.yml`:
1. Installs dependencies (`npm ci`) on Node 22.
2. Runs `npm run lint`.
3. Builds the production site (`npm run build`).
4. Verifies `dist/index.html`, `dist/CNAME` (`bondly.runs-at.dev`), and `dist/downloads`.
5. Publishes automatically to GitHub Pages.
