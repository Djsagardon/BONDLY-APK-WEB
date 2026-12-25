import { ArrowDownToLine, CheckCircle2, ShieldCheck, X } from 'lucide-react';
import { SITE_CONFIG } from '@/src/config/siteConfig';

interface DownloadSectionProps {
  apkAvailable: boolean;
  appVersion: string;
  releaseInfo: string;
  fileSizeLabel: string;
  updatedDateLabel: string;
  onDownloadClick: () => void;
}

export const SIMPLE_INSTALL_STEPS = [
  'Tap Install Mini Match to start downloading Mini-Match.apk directly to your Android phone.',
  'Open the downloaded file from your notification shade or Downloads folder.',
  'Because this app is installed outside Google Play, Android will ask you to confirm installation permission for your browser or file manager—approve it to continue.',
  'Tap Install, then open Mini Match and sign in with your Google account.',
];

export function DownloadSection({
  apkAvailable,
  appVersion,
  releaseInfo,
  fileSizeLabel,
  updatedDateLabel,
  onDownloadClick,
}: DownloadSectionProps) {
  return (
    <section
      id="download"
      className="border-b border-[#E5DCEB] dark:border-[#1E1B2E] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="flex flex-col justify-between rounded-2xl border border-[#E5DCEB] dark:border-[#2C2842] bg-white dark:bg-[#141220] p-7 sm:p-10 lg:col-span-7">
            <div>
              <p className="text-xs font-semibold text-[#D91B5C] dark:text-[#FF2D75]">
                Download &amp; Version Information
              </p>
              <h2 className="mt-2 font-display text-[clamp(1.75rem,3vw,2.5rem)] font-bold tracking-tight text-[#171324] dark:text-white">
                Install Mini Match on Android
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#4A435C] dark:text-[#D4D1E0]">
                Download the latest official Mini Match APK directly from this website. Android always asks for your confirmation when installing apps outside Google Play.
              </p>

              {/* Version Information Panel */}
              <dl className="mt-8 grid grid-cols-2 gap-6 border-y border-[#E5DCEB] dark:border-[#252138] py-5 sm:grid-cols-4">
                <div>
                  <dt className="text-xs text-[#6C6480] dark:text-[#9893AE]">Current Version</dt>
                  <dd className="mt-1 font-mono-code text-sm font-semibold text-[#171324] dark:text-white">
                    {appVersion}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#6C6480] dark:text-[#9893AE]">APK File Size</dt>
                  <dd className="mt-1 font-mono-code text-sm font-semibold text-[#171324] dark:text-white">
                    {fileSizeLabel}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#6C6480] dark:text-[#9893AE]">Last Updated</dt>
                  <dd className="mt-1 text-sm font-semibold text-[#171324] dark:text-white">
                    {updatedDateLabel}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#6C6480] dark:text-[#9893AE]">Android</dt>
                  <dd className="mt-1 text-sm font-semibold text-[#171324] dark:text-white">
                    {SITE_CONFIG.minAndroidVersion}
                  </dd>
                </div>
              </dl>

              <p className="mt-4 text-xs leading-relaxed text-[#6C6480] dark:text-[#9893AE]">
                <span className="font-semibold text-[#171324] dark:text-[#D4D1E0]">
                  Latest release:
                </span>{' '}
                {releaseInfo}
                {!apkAvailable && ' — Direct APK upload is pending.'}
              </p>
            </div>

            <div className="mt-8">
              <a
                href={SITE_CONFIG.apkDownloadPath}
                download={SITE_CONFIG.apkDownloadFilename}
                onClick={(e) => {
                  e.preventDefault();
                  onDownloadClick();
                }}
                className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-xl mm-gradient-bg px-6 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-opacity hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF2D75]"
              >
                <ArrowDownToLine className="h-4 w-4" />
                Install Mini Match
              </a>
            </div>
          </div>

          <div className="rounded-2xl border border-[#E5DCEB] dark:border-[#2C2842] bg-[#F3EDF7]/60 dark:bg-[#141220] p-7 sm:p-8 lg:col-span-5">
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="h-5 w-5 text-[#D91B5C] dark:text-[#FF2D75]" />
              <h3 className="font-display text-lg font-semibold text-[#171324] dark:text-white">
                How to install
              </h3>
            </div>
            <ol className="mt-5 space-y-4">
              {SIMPLE_INSTALL_STEPS.map((step, idx) => (
                <li
                  key={idx}
                  className="flex gap-3 text-sm leading-relaxed text-[#4A435C] dark:text-[#D4D1E0]"
                >
                  <span className="font-mono-code text-xs font-semibold text-[#D91B5C] dark:text-[#FF2D75] pt-0.5 shrink-0">
                    0{idx + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
            <p className="mt-6 border-t border-[#E5DCEB] dark:border-[#2C2842] pt-5 text-xs leading-relaxed text-[#6C6480] dark:text-[#9893AE]">
              Only download Mini Match from this official website. Android always requires your explicit confirmation before installing an APK file.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

interface InstallGuideModalProps {
  open: boolean;
  started: boolean;
  onClose: () => void;
}

export function InstallGuideModal({ open, started, onClose }: InstallGuideModalProps) {
  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="install-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0C0B13]/75 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-2xl border border-[#E5DCEB] dark:border-[#2C2842] bg-white dark:bg-[#141220] p-6 sm:p-7 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-2.5">
            {started ? (
              <CheckCircle2 className="h-5 w-5 text-[#D91B5C] dark:text-[#FF2D75] shrink-0" />
            ) : (
              <ShieldCheck className="h-5 w-5 text-[#D91B5C] dark:text-[#FF2D75] shrink-0" />
            )}
            <h3
              id="install-modal-title"
              className="font-display text-lg font-bold text-[#171324] dark:text-white"
            >
              {started ? 'Mini-Match.apk download started' : 'APK upload pending'}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close installation guide"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-[#6C6480] hover:bg-[#F3EDF7] dark:hover:bg-[#1C1A2C] dark:text-[#9893AE]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-[#4A435C] dark:text-[#D4D1E0]">
          {started
            ? 'Follow these steps on your Android phone once Mini-Match.apk finishes downloading. Android requires your confirmation to install apps outside Google Play:'
            : 'The signed Mini Match APK file is not yet available at this link. Once uploaded, clicking Install Mini Match will download Mini-Match.apk directly to your device.'}
        </p>

        <ol className="mt-5 space-y-3 border-t border-[#E5DCEB] dark:border-[#252138] pt-5">
          {SIMPLE_INSTALL_STEPS.map((step, idx) => (
            <li
              key={idx}
              className="flex gap-3 text-xs sm:text-sm leading-relaxed text-[#4A435C] dark:text-[#D4D1E0]"
            >
              <span className="font-mono-code text-xs font-semibold text-[#D91B5C] dark:text-[#FF2D75] pt-0.5 shrink-0">
                0{idx + 1}
              </span>
              <span>{step}</span>
            </li>
          ))}
        </ol>

        <button
          type="button"
          onClick={onClose}
          className="mt-6 inline-flex min-h-[44px] w-full items-center justify-center rounded-lg bg-[#D91B5C] dark:bg-[#FF2D75] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#B8144C] dark:hover:bg-[#E02064]"
        >
          Got it
        </button>
      </div>
    </div>
  );
}
