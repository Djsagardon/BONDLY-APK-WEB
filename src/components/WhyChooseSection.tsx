import { ShieldCheck, MessageCircle, UserCheck, SlidersHorizontal } from 'lucide-react';

const REASONS = [
  {
    icon: UserCheck,
    title: 'Permanent Member IDs',
    description:
      'Every member receives a unique BD identifier that cannot be changed, making profiles easier to recognize and harder to impersonate.',
  },
  {
    icon: ShieldCheck,
    title: 'Privacy kept separate',
    description:
      'Sensitive details such as your birth date and contact information are never shown on discovery cards or shared without your choice.',
  },
  {
    icon: MessageCircle,
    title: 'Trust before calling',
    description:
      'New members start with protected messaging that blocks phone numbers early on. Voice and video calls unlock gradually as accounts stay active.',
  },
  {
    icon: SlidersHorizontal,
    title: 'Controls in your hands',
    description:
      'Choose who can call you, hide your online presence, block or report unwanted accounts, or permanently delete your account inside Settings.',
  },
];

export function WhyChooseSection() {
  return (
    <section
      id="why-mini-match"
      className="border-b border-[#E5DCEB] dark:border-[#1E1B2E] bg-[#F3EDF7]/35 dark:bg-[#0F0D18] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold text-[#D91B5C] dark:text-[#FF2D75]">
            Why Choose Mini Match
          </p>
          <h2 className="mt-2 font-display text-[clamp(1.75rem,3vw,2.5rem)] font-bold tracking-tight text-[#171324] dark:text-white">
            Designed to slow down noise and protect real people.
          </h2>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {REASONS.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="rounded-2xl border border-[#E5DCEB] dark:border-[#2C2842] bg-white dark:bg-[#141220] p-6"
            >
              <Icon className="h-5 w-5 text-[#D91B5C] dark:text-[#FF2D75]" aria-hidden="true" />
              <h3 className="mt-4 font-display text-base font-semibold text-[#171324] dark:text-white">
                {title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#4A435C] dark:text-[#D4D1E0]">
                {description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
