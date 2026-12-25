import { useState } from 'react';
import { GENERATED_IMAGES } from '@/src/config/siteConfig';

const PRINCIPLES = [
  {
    number: '01',
    title: 'Why Mini Match was created',
    body: 'Casual apps often push phone numbers, social handles, and spam into conversations before trust exists. Mini Match keeps private personal details out of public profiles and gradually unlocks higher-trust ways to connect.',
  },
  {
    number: '02',
    title: 'How the Member ID system works',
    body: 'Every member receives one permanent, unique ID starting with BD (for example BD979241). You can share your Member ID with someone you trust so they can find you directly inside the app without exposing your private contact details.',
  },
  {
    number: '03',
    title: 'Vision and mission',
    body: 'To offer a calm, respectful space where adults (18+) can discover genuine matches across cities, keep control over visibility and call permissions, and quickly block or report accounts that violate community standards.',
  },
];

export function AboutSection() {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section
      id="about"
      className="border-b border-[#E5DCEB] dark:border-[#1E1B2E] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-stretch gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="relative h-full min-h-[280px] overflow-hidden rounded-2xl border border-[#E5DCEB] dark:border-[#2C2842] bg-[#F3EDF7] dark:bg-[#141220]">
              {!imgFailed ? (
                <img
                  src={GENERATED_IMAGES.communityMoment}
                  alt="Two adults enjoying a genuine conversation over coffee"
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="h-full w-full object-cover object-center"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center p-8 text-center text-sm text-[#6C6480] dark:text-[#9893AE]">
                  Genuine conversations built on mutual consent and respect.
                </div>
              )}
            </div>
          </div>

          <div className="flex flex-col justify-center lg:col-span-7">
            <p className="text-xs font-semibold text-[#D91B5C] dark:text-[#FF2D75]">
              About Mini Match
            </p>
            <h2 className="mt-2 font-display text-[clamp(1.75rem,3vw,2.5rem)] font-bold tracking-tight text-[#171324] dark:text-white">
              A structured approach to meeting people safely.
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#4A435C] dark:text-[#D4D1E0]">
              Mini Match is designed for adults who value authenticity, privacy, and respect. Every member completes their profile and agrees to community guidelines before entering discovery.
            </p>

            <div className="mt-8 divide-y divide-[#E5DCEB] dark:divide-[#252138] border-y border-[#E5DCEB] dark:border-[#252138]">
              {PRINCIPLES.map((item) => (
                <div key={item.number} className="py-5 sm:grid sm:grid-cols-12 sm:gap-4">
                  <div className="sm:col-span-4">
                    <h3 className="font-display text-base font-semibold text-[#171324] dark:text-white">
                      {item.number}. {item.title}
                    </h3>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[#4A435C] dark:text-[#D4D1E0] sm:col-span-8 sm:mt-0">
                    {item.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
