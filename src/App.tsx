import { useCallback, useEffect, useState } from 'react';
import { AboutSection } from '@/src/components/AboutSection';
import { DownloadSection, InstallGuideModal } from '@/src/components/DownloadSection';
import { FeaturesSection } from '@/src/components/FeaturesSection';
import { Footer } from '@/src/components/Footer';
import { HeroSection } from '@/src/components/HeroSection';
import {
  ContactSection,
  FaqSection,
  PrivacySection,
  TermsSection,
} from '@/src/components/LegalSupportSections';
import { LiveStatsSection } from '@/src/components/LiveStatsSection';
import { Navbar } from '@/src/components/Navbar';
import { WhyChooseSection } from '@/src/components/WhyChooseSection';
import { SITE_CONFIG } from '@/src/config/siteConfig';

const THEME_STORAGE_KEY = 'bondly-theme';

interface DirectDownloadState {
  directUrl: string | null;
  appVersion: string;
  fileSizeBytes: number | null;
  updatedAt: string | null;
}

function formatFileSize(bytes: number | null): string {
  if (!bytes || bytes <= 0) return 'Coming soon';
  const mb = bytes / (1024 * 1024);
  return `${mb.toFixed(1)} MB`;
}

export default function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    if (typeof window === 'undefined') return 'dark';
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    return saved === 'light' ? 'light' : 'dark';
  });

  const [downloadState, setDownloadState] = useState<DirectDownloadState>({
    directUrl: null,
    appVersion: `v${SITE_CONFIG.appVersion}`,
    fileSizeBytes: null,
    updatedAt: null,
  });

  const [modalOpen, setModalOpen] = useState(false);
  const [downloadStarted, setDownloadStarted] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage restrictions
    }
  }, [theme]);

  useEffect(() => {
    let active = true;
    async function checkLatestBuild() {
      try {
        const res = await fetch(SITE_CONFIG.latestReleaseApiUrl, {
          headers: { Accept: 'application/json' },
        });
        if (!active || !res.ok) return;

        const data = await res.json();
        const assets = Array.isArray(data?.assets) ? data.assets : [];
        const prodAsset =
          assets.find(
            (a: { name?: string }) =>
              typeof a?.name === 'string' &&
              a.name.toLowerCase().endsWith('.apk') &&
              !a.name.toLowerCase().includes('debug')
          ) || null;

        if (!prodAsset?.browser_download_url) return;

        setDownloadState({
          directUrl: prodAsset.browser_download_url,
          appVersion:
            typeof data?.tag_name === 'string' && data.tag_name.trim()
              ? data.tag_name.trim()
              : `v${SITE_CONFIG.appVersion}`,
          fileSizeBytes: typeof prodAsset.size === 'number' ? prodAsset.size : null,
          updatedAt: typeof data?.published_at === 'string' ? data.published_at : null,
        });
      } catch {
        // Keep coming-soon fallback cleanly when no direct build is published yet
      }
    }

    checkLatestBuild();
    return () => {
      active = false;
    };
  }, []);

  const handleDownloadClick = useCallback(() => {
    if (downloadState.directUrl) {
      const link = document.createElement('a');
      link.href = downloadState.directUrl;
      link.setAttribute('download', '');
      link.rel = 'noopener noreferrer';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setDownloadStarted(true);
      setModalOpen(true);
      return;
    }
    setDownloadStarted(false);
    setModalOpen(true);
  }, [downloadState.directUrl]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const updatedDateLabel = downloadState.updatedAt
    ? new Date(downloadState.updatedAt).toLocaleDateString('en-US', { dateStyle: 'medium' })
    : null;

  return (
    <div className="min-h-screen bg-[#FAF7FB] text-[#171324] dark:bg-[#0C0B13] dark:text-white transition-colors duration-200">
      <Navbar
        theme={theme}
        onToggleTheme={toggleTheme}
        onDownloadClick={handleDownloadClick}
      />
      <main>
        <HeroSection
          theme={theme}
          onToggleTheme={toggleTheme}
          onDownloadClick={handleDownloadClick}
        />
        <AboutSection />
        <FeaturesSection />
        <WhyChooseSection />
        <LiveStatsSection />
        <DownloadSection
          hasDirectFile={Boolean(downloadState.directUrl)}
          appVersion={downloadState.appVersion}
          fileSizeLabel={formatFileSize(downloadState.fileSizeBytes)}
          updatedDateLabel={updatedDateLabel}
          onDownloadClick={handleDownloadClick}
        />
        <FaqSection />
        <PrivacySection />
        <TermsSection />
        <ContactSection />
      </main>
      <Footer
        theme={theme}
        onToggleTheme={toggleTheme}
        onDownloadClick={handleDownloadClick}
      />
      <InstallGuideModal
        open={modalOpen}
        started={downloadStarted}
        onClose={() => setModalOpen(false)}
      />
    </div>
  );
}
