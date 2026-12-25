import { useState } from 'react';
import { GENERATED_IMAGES } from '@/src/config/siteConfig';

const APP_FEATURES = [
  {
    index: '01',
    title: 'Profiles & Discovery',
    summary:
      'Build a personal profile with up to 5 photos, your bio, interests, city and state, and preferences. Private details such as your birth date and contact information stay hidden from discovery.',
    span: 'lg:col-span-7',
  },
  {
    index: '02',
    title: 'Permanent Member ID Search',
    summary:
      'Every member receives a unique, permanent Member ID. Find people you know directly by searching their ID or share yours without giving away personal phone numbers.',
    span: 'lg:col-span-5',
  },
  {
    index: '03',
    title: 'Match Requests & Mutual Matches',
    summary:
      'Send likes and match requests, manage incoming invitations, block unwanted accounts, and submit confidential safety reports from any profile.',
    span: 'lg:col-span-5',
  },
  {
    index: '04',
    title: 'Protected In-App Messaging',
    summary:
      'Chat in real time with sent, delivered, and seen receipts, photo sharing, and delete-for-everyone. New members are protected by a contact-sharing filter that blocks phone numbers early on.',
    span: 'lg:col-span-7',
  },
  {
    index: '05',
    title: 'Voice & Video Calling',
    summary:
      'Place voice and video calls directly inside Mini Match with call history, call details, and incoming alerts. Calls are never recorded and unlock gradually as trust grows.',
    span: 'lg:col-span-6',
  },
  {
    index: '06',
    title: 'Live Selfie Check & Alerts',
    summary:
      'During onboarding, an optional consent-based selfie check helps confirm a real person is creating the profile. Raw selfie camera images are checked temporarily on your phone and are never uploaded or saved.',
    span: 'lg:col-span-6',
  },
];

const TRUST_LEVELS = [
  {
    level: 'Level 1',
    name: 'New Member',
    criteria: 'Completed profile & community rules',
    unlocks: 'Discovery, Member ID search, match requests, protected chat (phone numbers filtered)',
  },
  {
    level: 'Level 2',
    name: 'Member',
    criteria: '7+ days on Mini Match · 5 active days · 5 photos',
    unlocks: 'Voice calling and relaxed contact-sharing limits',
  },
  {
    level: 'Level 3',
    name: 'Trusted',
    criteria: '30+ days on Mini Match · 15 active days',
    unlocks: 'Video calling',
  },
];

export function FeaturesSection() {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section
      id="features"
      className="border-b border-[#E5DCEB] dark:border-[#1E1B2E] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold text-[#D91B5C] dark:text-[#FF2D75]">
            Features
          </p>
          <h2 className="mt-2 font-display text-[clamp(1.75rem,3vw,2.5rem)] font-bold tracking-tight text-[#171324] dark:text-white">
            Everything you need for safe, intentional connections.
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#4A435C] dark:text-[#D4D1E0]">
            Thoughtful features designed to help you meet genuine people at your own pace.
          </p>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-12">
          {APP_FEATURES.map((feat) => (
            <article
              key={feat.index}
              className={`${feat.span} flex flex-col justify-between rounded-2xl border border-[#E5DCEB] dark:border-[#2C2842] bg-white dark:bg-[#141220] p-6 sm:p-8 transition-colors duration-200 hover:border-[#D91B5C]/40 dark:hover:border-[#FF2D75]/40`}
            >
              <div>
                <p className="font-mono-code text-xs text-[#6C6480] dark:text-[#9893AE]">
                  {feat.index}
                </p>
                <h3 className="mt-3 font-display text-xl font-semibold text-[#171324] dark:text-white">
                  {feat.title}
                </h3>
                <p className="mt-3 max-w-prose text-sm leading-relaxed text-[#4A435C] dark:text-[#D4D1E0]">
                  {feat.summary}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 grid items-stretch gap-8 lg:grid-cols-12">
          <div className="overflow-hidden rounded-2xl border border-[#E5DCEB] dark:border-[#2C2842] bg-white dark:bg-[#141220] p-6 sm:p-8 lg:col-span-8">
            <h3 className="font-display text-xl font-semibold text-[#171324] dark:text-white">
              Trust progression for calling
            </h3>
            <p className="mt-2 text-sm text-[#4A435C] dark:text-[#D4D1E0]">
              To help prevent impersonation and unwanted calls, Mini Match unlocks voice and video calling as you remain active over time.
            </p>
            <div className="mt-6 overflow-x-auto">
              <table className="w-full min-w-[520px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-[#E5DCEB] dark:border-[#2C2842] text-xs font-semibold text-[#6C6480] dark:text-[#9893AE]">
                    <th className="pb-3 pr-4">Tier</th>
                    <th className="pb-3 pr-4">Requirement</th>
                    <th className="pb-3">Capabilities</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E5DCEB] dark:divide-[#252138]">
                  {TRUST_LEVELS.map((tier) => (
                    <tr key={tier.level}>
                      <td className="py-4 pr-4 font-semibold text-[#171324] dark:text-white whitespace-nowrap">
                        <span className="font-mono-code text-[#D91B5C] dark:text-[#FF2D75]">
                          {tier.level}
                        </span>
                        <span className="ml-2 font-normal text-[#6C6480] dark:text-[#9893AE]">
                          {tier.name}
                        </span>
                      </td>
                      <td className="py-4 pr-4 text-[#4A435C] dark:text-[#D4D1E0]">
                        {tier.criteria}
                      </td>
                      <td className="py-4 text-[#4A435C] dark:text-[#D4D1E0]">
                        {tier.unlocks}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="relative min-h-[240px] overflow-hidden rounded-2xl border border-[#E5DCEB] dark:border-[#2C2842] bg-[#141220] lg:col-span-4">
            {!imgFailed ? (
              <img
                src={GENERATED_IMAGES.safetyPrivacy}
                alt="Minimalist smartphone resting on dark slate beside a warm cup of coffee"
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="h-full w-full object-cover object-center"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center p-6 text-center text-sm text-[#9893AE]">
                Built-in privacy controls give you full control over your account.
              </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0C0B13]/90 via-[#0C0B13]/35 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6">
              <p className="text-xs font-medium text-[#D4D1E0]">Your privacy, your pace</p>
              <p className="mt-1 font-display text-lg font-semibold text-white">
                Manage online visibility, call permissions, blocked accounts, and account deletion anytime in Settings.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
