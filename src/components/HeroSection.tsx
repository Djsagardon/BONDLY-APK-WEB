import { ArrowDownToLine, Moon, Sun } from 'lucide-react';
import { AppPreviewMockup } from '@/src/components/AppPreviewMockup';
import { BRAND_ASSETS, GENERATED_IMAGES, SITE_CONFIG } from '@/src/config/siteConfig';

interface HeroSectionProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onDownloadClick: () => void;
}

export function HeroSection({ theme, onToggleTheme, onDownloadClick }: HeroSectionProps) {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-[#E5DCEB] dark:border-[#1E1B2E]"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.06] dark:opacity-[0.22]"
        aria-hidden="true"
      >
        <img
          src={GENERATED_IMAGES.heroBackdrop}
          alt=""
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#FAF7FB] via-[#FAF7FB]/80 to-[#FAF7FB] dark:from-[#0C0B13]/60 dark:via-[#0C0B13]/85 dark:to-[#0C0B13]" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 pt-12 pb-16 sm:px-6 sm:pt-16 sm:pb-24 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <div className="mb-7 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <img
                  src={BRAND_ASSETS.favicon}
                  alt="Mini Match app icon"
                  className="h-12 w-12 rounded-xl border border-[#E5DCEB] dark:border-[#2C2842] object-cover shadow-sm"
                />
                <div className="text-xs leading-snug text-[#6C6480] dark:text-[#9893AE]">
                  <span className="font-medium text-[#171324] dark:text-white">
                    Official Android App
                  </span>
                  <span aria-hidden="true"> · </span>
                  <span className="font-mono-code">v{SITE_CONFIG.appVersion}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={onToggleTheme}
                aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
                className="hidden sm:inline-flex items-center gap-1.5 rounded-lg border border-[#E5DCEB] dark:border-[#2C2842] bg-white/80 dark:bg-[#141220]/80 px-3 py-1.5 text-xs font-medium text-[#4A435C] dark:text-[#D4D1E0] whitespace-nowrap shrink-0 transition-colors hover:text-[#171324] dark:hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF2D75]"
              >
                {theme === 'dark' ? (
                  <>
                    <Sun className="h-3.5 w-3.5" />
                    Light
                  </>
                ) : (
                  <>
                    <Moon className="h-3.5 w-3.5" />
                    Dark
                  </>
                )}
              </button>
            </div>

            <div className="mb-5">
              <img
                src={BRAND_ASSETS.logoDark}
                alt="Mini Match"
                className="hidden h-20 w-auto object-contain object-left dark:block sm:h-24"
              />
              <img
                src={BRAND_ASSETS.logoLight}
                alt="Mini Match"
                className="block h-20 w-auto object-contain object-left dark:hidden sm:h-24"
              />
            </div>

            <h1 className="font-display text-[clamp(2.25rem,4.3vw,3.75rem)] font-bold leading-[1.08] tracking-tight text-[#171324] dark:text-white">
              Meaningful connections built around{' '}
              <span className="mm-gradient-text">dignity and privacy.</span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#4A435C] dark:text-[#D4D1E0] sm:text-lg">
              Mini Match is a modern Android app for meeting genuine people—with permanent Member IDs, protected messaging, live selfie checks, and voice and video calling that unlocks as trust grows.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={SITE_CONFIG.apkDownloadPath}
                download={SITE_CONFIG.apkDownloadFilename}
                onClick={(e) => {
                  e.preventDefault();
                  onDownloadClick();
                }}
                className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-xl mm-gradient-bg px-6 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 shadow-lg shadow-[#FF2D75]/20 transition-opacity duration-150 hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF2D75]"
              >
                <ArrowDownToLine className="h-4 w-4" />
                Install Mini Match
              </a>
              <a
                href="#about"
                className="inline-flex min-h-[48px] items-center justify-center rounded-xl border border-[#E5DCEB] dark:border-[#34304E] bg-white/80 dark:bg-[#141220]/80 px-6 py-3 text-sm font-semibold text-[#171324] dark:text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#F3EDF7] dark:hover:bg-[#1C1A2C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF2D75]"
              >
                Learn More
              </a>
            </div>

            <dl className="mt-10 grid max-w-xl grid-cols-2 gap-6 border-t border-[#E5DCEB] dark:border-[#252138] pt-6 sm:grid-cols-3">
              <div>
                <dt className="text-xs text-[#6C6480] dark:text-[#9893AE]">Platform</dt>
                <dd className="mt-1 text-sm font-semibold text-[#171324] dark:text-white">
                  {SITE_CONFIG.minAndroidVersion}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#6C6480] dark:text-[#9893AE]">Sign-in</dt>
                <dd className="mt-1 text-sm font-semibold text-[#171324] dark:text-white">
                  Google Account
                </dd>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <dt className="text-xs text-[#6C6480] dark:text-[#9893AE]">Age Requirement</dt>
                <dd className="mt-1 text-sm font-semibold text-[#171324] dark:text-white">
                  18+ Adults Only
                </dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-5">
            <AppPreviewMockup />
          </div>
        </div>
      </div>
    </section>
  );
}
