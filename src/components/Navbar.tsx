import { Menu, Moon, Sun, X } from 'lucide-react';
import { useState } from 'react';
import { SITE_CONFIG } from '@/src/config/siteConfig';

interface NavbarProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onDownloadClick: () => void;
}

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Features', href: '#features' },
  { label: 'Why Mini Match', href: '#why-mini-match' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar({ theme, onToggleTheme, onDownloadClick }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#E5DCEB] dark:border-[#252138] bg-[#FAF7FB]/90 dark:bg-[#0C0B13]/90 backdrop-blur-md transition-colors duration-200">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single clean wordmark */}
        <a
          href="#top"
          className="font-display text-xl font-bold tracking-tight text-[#171324] dark:text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF2D75]"
        >
          Mini Match
        </a>

        {/* Zone 2: 5 concise single-line smooth-scroll links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-[#4A435C] dark:text-[#D4D1E0]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#171324] dark:hover:text-white after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-0 after:bg-[#D91B5C] dark:after:bg-[#FF2D75] after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF2D75]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action on desktop, compact menu button on mobile */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href={SITE_CONFIG.apkDownloadPath}
            download={SITE_CONFIG.apkDownloadFilename}
            onClick={(e) => {
              e.preventDefault();
              onDownloadClick();
            }}
            className="hidden md:inline-flex items-center justify-center rounded-lg bg-[#D91B5C] dark:bg-[#FF2D75] px-4 py-2 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#B8144C] dark:hover:bg-[#E02064] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF2D75]"
          >
            Install Mini Match
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="inline-flex md:hidden h-11 w-11 items-center justify-center rounded-lg text-[#171324] dark:text-white hover:bg-[#F3EDF7] dark:hover:bg-[#1C1A2C] transition-colors"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-[#E5DCEB] dark:border-[#252138] bg-[#FAF7FB] dark:bg-[#0C0B13] px-4 py-4">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium text-[#171324] dark:text-white hover:bg-[#F3EDF7] dark:hover:bg-[#1C1A2C] transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#privacy"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium text-[#171324] dark:text-white hover:bg-[#F3EDF7] dark:hover:bg-[#1C1A2C] transition-colors"
            >
              Privacy Policy
            </a>
            <a
              href="#terms"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium text-[#171324] dark:text-white hover:bg-[#F3EDF7] dark:hover:bg-[#1C1A2C] transition-colors"
            >
              Terms &amp; Conditions
            </a>
            <div className="my-2 border-t border-[#E5DCEB] dark:border-[#252138]" />
            <div className="flex items-center justify-between gap-3 px-1">
              <button
                type="button"
                onClick={onToggleTheme}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#E5DCEB] dark:border-[#2C2842] bg-white dark:bg-[#141220] px-3.5 text-sm font-medium text-[#171324] dark:text-white transition-colors"
              >
                {theme === 'dark' ? (
                  <>
                    <Sun className="h-4 w-4" />
                    Light
                  </>
                ) : (
                  <>
                    <Moon className="h-4 w-4" />
                    Dark
                  </>
                )}
              </button>
              <a
                href={SITE_CONFIG.apkDownloadPath}
                download={SITE_CONFIG.apkDownloadFilename}
                onClick={(e) => {
                  e.preventDefault();
                  setMobileOpen(false);
                  onDownloadClick();
                }}
                className="inline-flex min-h-[44px] flex-1 items-center justify-center rounded-lg bg-[#D91B5C] dark:bg-[#FF2D75] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#B8144C] dark:hover:bg-[#E02064]"
              >
                Install Mini Match
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
