import { Moon, Sun } from 'lucide-react';
import { BRAND_ASSETS, SITE_CONFIG } from '@/src/config/siteConfig';

interface FooterProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onDownloadClick: () => void;
}

export function Footer({ theme, onToggleTheme, onDownloadClick }: FooterProps) {
  return (
    <footer className="border-t border-[#E5DCEB] dark:border-[#1E1B2E] bg-[#F3EDF7]/45 dark:bg-[#09080E]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-start">
          <div className="max-w-sm">
            <div className="flex items-center gap-2.5">
              <img
                src={BRAND_ASSETS.favicon}
                alt="Mini Match"
                className="h-8 w-8 rounded-lg border border-[#E5DCEB] dark:border-[#2C2842] object-cover"
              />
              <span className="font-display text-lg font-bold tracking-tight text-[#171324] dark:text-white">
                Mini Match
              </span>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-[#6C6480] dark:text-[#9893AE]">
              Genuine connections built around dignity, privacy, and respect.
            </p>
            <p className="mt-1.5 text-xs text-[#6C6480] dark:text-[#9893AE]">
              {SITE_CONFIG.hostname}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 text-xs">
            <div className="space-y-2.5">
              <p className="font-semibold text-[#171324] dark:text-white">Explore</p>
              <a href="#about" className="block text-[#6C6480] dark:text-[#9893AE] hover:text-[#171324] dark:hover:text-white">
                About
              </a>
              <a href="#features" className="block text-[#6C6480] dark:text-[#9893AE] hover:text-[#171324] dark:hover:text-white">
                Features
              </a>
              <a href="#why-mini-match" className="block text-[#6C6480] dark:text-[#9893AE] hover:text-[#171324] dark:hover:text-white">
                Why Mini Match
              </a>
              <a href="#statistics" className="block text-[#6C6480] dark:text-[#9893AE] hover:text-[#171324] dark:hover:text-white">
                Community
              </a>
              <a
                href={SITE_CONFIG.apkDownloadPath}
                download={SITE_CONFIG.apkDownloadFilename}
                onClick={(e) => {
                  e.preventDefault();
                  onDownloadClick();
                }}
                className="block text-left text-[#6C6480] dark:text-[#9893AE] hover:text-[#171324] dark:hover:text-white"
              >
                Install Mini Match
              </a>
            </div>

            <div className="space-y-2.5">
              <p className="font-semibold text-[#171324] dark:text-white">Legal &amp; Help</p>
              <a href="#faq" className="block text-[#6C6480] dark:text-[#9893AE] hover:text-[#171324] dark:hover:text-white">
                FAQ
              </a>
              <a href="#privacy" className="block text-[#6C6480] dark:text-[#9893AE] hover:text-[#171324] dark:hover:text-white">
                Privacy Policy
              </a>
              <a href="#terms" className="block text-[#6C6480] dark:text-[#9893AE] hover:text-[#171324] dark:hover:text-white">
                Terms &amp; Conditions
              </a>
              <a href="#contact" className="block text-[#6C6480] dark:text-[#9893AE] hover:text-[#171324] dark:hover:text-white">
                Contact &amp; Support
              </a>
            </div>

            <div className="col-span-2 sm:col-span-1 space-y-2.5">
              <p className="font-semibold text-[#171324] dark:text-white">Appearance</p>
              <button
                type="button"
                onClick={onToggleTheme}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5DCEB] dark:border-[#2C2842] bg-white dark:bg-[#141220] px-3 py-1.5 text-xs font-medium text-[#171324] dark:text-white transition-colors hover:bg-[#F3EDF7] dark:hover:bg-[#1C1A2C]"
              >
                {theme === 'dark' ? (
                  <>
                    <Sun className="h-3.5 w-3.5" />
                    Light mode
                  </>
                ) : (
                  <>
                    <Moon className="h-3.5 w-3.5" />
                    Dark mode
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-2 border-t border-[#E5DCEB] dark:border-[#1E1B2E] pt-6 text-xs text-[#6C6480] dark:text-[#9893AE] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Mini Match. All rights reserved.</p>
          <p>For Android 7.0 or newer · 18+ only.</p>
        </div>
      </div>
    </footer>
  );
}
