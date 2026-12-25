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

const THEME_STORAGE_KEY = 'mini-match-theme';

interface ApkMetaState {
  available: boolean;
  fileSizeBytes: number | null;
  lastModified: string | null;
}

function formatFileSize(bytes: number | null, fallback: string): string {
  if (bytes && bytes > 0) {
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  }
  return fallback || 'Pending upload';
}

function formatUpdatedDate(isoOrHttpDate: string | null, fallback: string): string {
  if (isoOrHttpDate) {
    const parsed = new Date(isoOrHttpDate);
    if (!Number.isNaN(parsed.getTime())) {
      return parsed.toLocaleDateString('en-US', { dateStyle: 'medium' });
    }
  }
  return fallback || 'Pending upload';
}

export default function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    if (typeof window === 'undefined') return 'dark';
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    return saved === 'light' ? 'light' : 'dark';
  });

  const [apkMeta, setApkMeta] = useState<ApkMetaState>({
    available: false,
    fileSizeBytes: null,
    lastModified: null,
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
    async function probeLocalApk() {
      try {
        const res = await fetch(SITE_CONFIG.apkDownloadPath, { method: 'HEAD' });
        if (!active) return;
        const contentType = (res.headers.get('content-type') || '').toLowerCase();
        // Guard against SPA/404 HTML fallbacks pretending to be 200 OK
        const isBinaryApk = res.ok && !contentType.includes('text/html');
        if (!isBinaryApk) {
          setApkMeta({ available: false, fileSizeBytes: null, lastModified: null });
          return;
        }
        const rawLength = res.headers.get('content-length');
        const parsedLength = rawLength ? Number.parseInt(rawLength, 10) : null;
        setApkMeta({
          available: true,
          fileSizeBytes:
            parsedLength !== null && Number.isFinite(parsedLength) && parsedLength > 0
              ? parsedLength
              : null,
          lastModified: res.headers.get('last-modified'),
        });
      } catch {
        if (active) {
          setApkMeta({ available: false, fileSizeBytes: null, lastModified: null });
        }
      }
    }

    probeLocalApk();
    return () => {
      active = false;
    };
  }, []);

  const handleDownloadClick = useCallback(async () => {
    let canDownload = apkMeta.available;
    if (!canDownload) {
      try {
        const res = await fetch(SITE_CONFIG.apkDownloadPath, { method: 'HEAD' });
        const contentType = (res.headers.get('content-type') || '').toLowerCase();
        canDownload = res.ok && !contentType.includes('text/html');
        if (canDownload) {
          const rawLength = res.headers.get('content-length');
          const parsedLength = rawLength ? Number.parseInt(rawLength, 10) : null;
          setApkMeta({
            available: true,
            fileSizeBytes:
              parsedLength !== null && Number.isFinite(parsedLength) && parsedLength > 0
                ? parsedLength
                : null,
            lastModified: res.headers.get('last-modified'),
          });
        }
      } catch {
        canDownload = false;
      }
    }

    if (canDownload) {
      const link = document.createElement('a');
      link.href = SITE_CONFIG.apkDownloadPath;
      link.setAttribute('download', SITE_CONFIG.apkDownloadFilename);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setDownloadStarted(true);
      setModalOpen(true);
      return;
    }

    setDownloadStarted(false);
    setModalOpen(true);
  }, [apkMeta.available]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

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
          apkAvailable={apkMeta.available}
          appVersion={`v${SITE_CONFIG.appVersion}`}
          releaseInfo={SITE_CONFIG.releaseInfo}
          fileSizeLabel={formatFileSize(apkMeta.fileSizeBytes, SITE_CONFIG.apkFileSize)}
          updatedDateLabel={formatUpdatedDate(apkMeta.lastModified, SITE_CONFIG.lastUpdated)}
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
