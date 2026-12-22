# Bondly Official Website

Official single-page website for **Bondly**, automatically built and published via GitHub Actions and GitHub Pages to `https://bondly.runs-at.dev`.

## Automatic Build & Publishing

Every push to the `main` branch automatically triggers `.github/workflows/deploy-pages.yml`, which:

1. Checks out the latest code.
2. Installs dependencies (`npm ci`).
3. Runs TypeScript error checks (`npm run lint`).
4. Builds the production website (`npm run build`).
5. Verifies `dist/index.html` and `dist/CNAME` (`bondly.runs-at.dev`).
6. Automatically publishes the updated site to GitHub Pages.

### One-Time Repository Setup (`bondly-website`)

1. Push this project to the `main` branch of your separate `bondly-website` repository.
2. In **Settings → Pages → Build and deployment**, set **Source** to **GitHub Actions**.
3. Under **Settings → Actions → General → Workflow permissions**, confirm read/write permissions are enabled if requested.
4. At your DNS provider for `runs-at.dev`, create a `CNAME` record pointing `bondly` to `djsagardon.github.io`.
5. In **Settings → Pages → Custom domain**, enter `bondly.runs-at.dev`, save, and enable **Enforce HTTPS**.

## How to Update the Website in the Future

1. Edit the content or images locally (or export updates).
2. Commit and push your changes to `main`:
   ```bash
   git add .
   git commit -m "Update website"
   git push origin main
   ```
3. GitHub Actions automatically builds, checks for errors, and publishes the update to `https://bondly.runs-at.dev`. No manual build or upload is required.

## Connecting the Direct App Download

The `Download Bondly` buttons automatically check for the newest production installer asset on the Android repository's latest release and trigger a direct file download without sending visitors to any external technical page.

Right now, the Android repository has **no published releases or tags** yet (only 14-day workflow artifacts). Once you publish a production release with a non-debug `.apk` asset from your Android repository, this website will automatically pick it up—displaying the real version, size, and starting a direct download when clicked.

## Optional Community Statistics

Set `publicStatsUrl` in `src/config/siteConfig.ts` to a privacy-safe public summary JSON file (e.g. `/stats.json`) containing only anonymous aggregate counts (`totalMembers`, `activeMembers`, `totalMatches`, `updatedAt`). No database identifiers or credentials should ever be placed in client-side code.
