import { Check, ChevronDown, ChevronUp, Copy } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { SITE_CONFIG } from '@/src/config/siteConfig';

const FAQ_ITEMS = [
  {
    q: 'How do I unlock Voice and Video Calls?',
    a: 'Mini Match uses trust levels to keep calling safe. Complete your profile with 5 photos and stay active for 5 days (7+ days on Mini Match) to reach Level 2 for Voice Calling. Reach 30+ days on Mini Match and 15 active days to unlock Level 3 Video Calling.',
  },
  {
    q: 'Why are phone numbers blocked in chat for new members?',
    a: 'To protect members from spam and unwanted contact, new members cannot share phone numbers or payment links in chat. Conversations stay protected inside Mini Match until trust is established.',
  },
  {
    q: 'How do I find someone using a Member ID?',
    a: 'Every Mini Match member has a permanent ID starting with BD (for example BD979241). Open Search by Member ID inside Discover or Settings to look up someone directly.',
  },
  {
    q: 'Is Mini Match available on the Google Play Store?',
    a: 'Not yet. Mini Match is currently available as a direct Android APK download from the Install Mini Match button on this official website. Android will ask for your confirmation before completing installation.',
  },
  {
    q: 'How do I report or block someone?',
    a: 'Open any member profile or chat menu and select Report or Block. Reports are confidential and reviewed by our moderation team.',
  },
  {
    q: 'How does the live selfie check work?',
    a: 'With your consent during sign-up, Mini Match checks your live selfie temporarily on your phone to help confirm a real person is creating the profile. Your raw selfie image is never uploaded or stored.',
  },
];

const PRIVACY_SECTIONS = [
  {
    title: '1. Information Collected',
    body: 'Mini Match collects the information you provide to operate your account, including your Google sign-in identity, display name, date of birth/age, gender, preferences, city and state, bio, interests, Member ID, uploaded profile photos (up to 5), match and chat messages, call history details, and notification settings.',
  },
  {
    title: '2. Live Selfie Check Privacy',
    body: 'With your explicit consent during registration, Mini Match performs a preliminary live selfie check directly on your device. Raw selfie camera images are processed only in temporary memory on your phone and are never uploaded or saved. Only the check status and timestamp are kept with your account.',
  },
  {
    title: '3. Voice & Video Calls and Permissions',
    body: 'Microphone and camera permissions are requested only when you place, answer, or join a call, or take your live selfie check. Basic call details (participants, call type, time, and duration) are saved for your call history. Mini Match does not record voice or video calls.',
  },
  {
    title: '4. Keeping Private Details Private',
    body: 'Private account information—such as your date of birth, contact info, notification settings, and selfie-check details—is kept separate from what other members see in discovery.',
  },
  {
    title: '5. Your Controls & Account Deletion',
    body: 'You can edit your profile, manage photos, block or report members, adjust privacy settings, or permanently delete your account anytime inside the app under Settings > Delete Account.',
  },
  {
    title: '6. Policy Updates',
    body: 'We may update this Privacy Policy before wide public launch and periodically thereafter. Continued use of Mini Match after updates are published means you accept the revised policy.',
  },
];

const TERMS_SECTIONS = [
  {
    title: '1. Eligibility (18+ Only)',
    body: 'You must be at least 18 years old and legally able to enter into a binding agreement to create or use a Mini Match account.',
  },
  {
    title: '2. Respectful Conduct & Safety',
    body: 'Harassment, hate speech, impersonation, scams, unsolicited explicit content, threats, spam, and unlawful activity are strictly prohibited.',
  },
  {
    title: '3. Account Security & Member IDs',
    body: 'You are responsible for safeguarding your Google sign-in and account activity. Permanent Member IDs are assigned once to protect identity integrity and deter abuse.',
  },
  {
    title: '4. Photos & Verification Checks',
    body: 'You must upload genuine photos of yourself. The live selfie check is a preliminary step to deter impersonation and is not a guarantee of another member’s identity.',
  },
  {
    title: '5. Fair-Use Limits & Moderation',
    body: 'Discovery, messaging safeguards, and calling eligibility follow trust levels and fair-use limits. Accounts violating guidelines may be warned, suspended, or removed. You may delete your account anytime in Settings.',
  },
  {
    title: '6. Updates & Disclaimers',
    body: 'Mini Match is provided on an "as is" basis. Always use care when communicating with or meeting people in person. These Terms may be updated periodically.',
  },
];

export function FaqSection() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="border-b border-[#E5DCEB] dark:border-[#1E1B2E] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold text-[#D91B5C] dark:text-[#FF2D75]">
            FAQ
          </p>
          <h2 className="mt-2 font-display text-[clamp(1.75rem,3vw,2.5rem)] font-bold tracking-tight text-[#171324] dark:text-white">
            Frequently asked questions
          </h2>
        </div>

        <div className="mt-10 rounded-2xl border border-[#E5DCEB] dark:border-[#2C2842] bg-white dark:bg-[#141220] px-6 sm:px-8 divide-y divide-[#E5DCEB] dark:divide-[#252138]">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={item.q} className="py-5">
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 text-left font-display text-base font-semibold text-[#171324] dark:text-white"
                >
                  <span>{item.q}</span>
                  {isOpen ? (
                    <ChevronUp className="h-4 w-4 text-[#6C6480] shrink-0" />
                  ) : (
                    <ChevronDown className="h-4 w-4 text-[#6C6480] shrink-0" />
                  )}
                </button>
                {isOpen && (
                  <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-[#4A435C] dark:text-[#D4D1E0]">
                    {item.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function PrivacySection() {
  return (
    <section
      id="privacy"
      className="border-b border-[#E5DCEB] dark:border-[#1E1B2E] bg-[#F3EDF7]/35 dark:bg-[#0F0D18] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold text-[#D91B5C] dark:text-[#FF2D75]">
            Privacy Policy
          </p>
          <h2 className="mt-2 font-display text-[clamp(1.75rem,3vw,2.5rem)] font-bold tracking-tight text-[#171324] dark:text-white">
            How Mini Match protects your information
          </h2>
        </div>

        <div className="mt-10 grid gap-8 md:grid-cols-2 rounded-2xl border border-[#E5DCEB] dark:border-[#2C2842] bg-white dark:bg-[#141220] p-6 sm:p-8">
          {PRIVACY_SECTIONS.map((sec) => (
            <div key={sec.title}>
              <h3 className="font-display text-base font-semibold text-[#171324] dark:text-white">
                {sec.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#4A435C] dark:text-[#D4D1E0]">
                {sec.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function TermsSection() {
  return (
    <section
      id="terms"
      className="border-b border-[#E5DCEB] dark:border-[#1E1B2E] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold text-[#D91B5C] dark:text-[#FF2D75]">
            Terms and Conditions
          </p>
          <h2 className="mt-2 font-display text-[clamp(1.75rem,3vw,2.5rem)] font-bold tracking-tight text-[#171324] dark:text-white">
            Community rules and expectations
          </h2>
        </div>

        <div className="mt-10 grid gap-8 md:grid-cols-2 rounded-2xl border border-[#E5DCEB] dark:border-[#2C2842] bg-white dark:bg-[#141220] p-6 sm:p-8">
          {TERMS_SECTIONS.map((sec) => (
            <div key={sec.title}>
              <h3 className="font-display text-base font-semibold text-[#171324] dark:text-white">
                {sec.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#4A435C] dark:text-[#D4D1E0]">
                {sec.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('General Support');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  const handlePrepareInquiry = async (e: FormEvent) => {
    e.preventDefault();
    setError('');

    if (!name.trim()) {
      setError('Please enter your name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (message.trim().length < 10) {
      setError('Please enter a brief message (at least 10 characters).');
      return;
    }

    const formatted = `Topic: ${topic}\nName: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`;

    if (SITE_CONFIG.supportEmail) {
      const subject = encodeURIComponent(`Mini Match Support: ${topic}`);
      const body = encodeURIComponent(formatted);
      window.location.href = `mailto:${SITE_CONFIG.supportEmail}?subject=${subject}&body=${body}`;
      return;
    }

    try {
      await navigator.clipboard.writeText(formatted);
      setCopied(true);
      setTimeout(() => setCopied(false), 3500);
    } catch {
      setError('Clipboard unavailable. Please copy your message manually.');
    }
  };

  return (
    <section
      id="contact"
      className="bg-[#F3EDF7]/35 dark:bg-[#0F0D18] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 rounded-2xl border border-[#E5DCEB] dark:border-[#2C2842] bg-white dark:bg-[#141220] p-6 sm:p-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold text-[#D91B5C] dark:text-[#FF2D75]">
              Contact &amp; Support
            </p>
            <h2 className="mt-2 font-display text-[clamp(1.75rem,3vw,2.25rem)] font-bold tracking-tight text-[#171324] dark:text-white">
              We&apos;re here to help
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#4A435C] dark:text-[#D4D1E0]">
              {SITE_CONFIG.supportEmail
                ? `Reach our support team at ${SITE_CONFIG.supportEmail}${SITE_CONFIG.supportHours ? ` (${SITE_CONFIG.supportHours})` : ''}.`
                : 'Our official public support email will be published here shortly. You can use the form to prepare your message in advance.'}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[#4A435C] dark:text-[#D4D1E0]">
              To report a safety concern about another member, open their profile inside the app and tap{' '}
              <strong className="font-semibold text-[#171324] dark:text-white">Report</strong> for confidential review.
            </p>
          </div>

          <form onSubmit={handlePrepareInquiry} noValidate className="space-y-4 lg:col-span-7">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block text-xs font-medium text-[#4A435C] dark:text-[#D4D1E0]"
                >
                  Your name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Full name"
                  className="w-full rounded-lg border border-[#E5DCEB] dark:border-[#2C2842] bg-[#FAF7FB] dark:bg-[#0C0B13] px-3.5 py-2.5 text-sm text-[#171324] dark:text-white placeholder-[#9893AE] focus:border-[#D91B5C] dark:focus:border-[#FF2D75] focus:outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1.5 block text-xs font-medium text-[#4A435C] dark:text-[#D4D1E0]"
                >
                  Email address
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-lg border border-[#E5DCEB] dark:border-[#2C2842] bg-[#FAF7FB] dark:bg-[#0C0B13] px-3.5 py-2.5 text-sm text-[#171324] dark:text-white placeholder-[#9893AE] focus:border-[#D91B5C] dark:focus:border-[#FF2D75] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-topic"
                className="mb-1.5 block text-xs font-medium text-[#4A435C] dark:text-[#D4D1E0]"
              >
                Topic
              </label>
              <select
                id="contact-topic"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="w-full rounded-lg border border-[#E5DCEB] dark:border-[#2C2842] bg-[#FAF7FB] dark:bg-[#0C0B13] px-3.5 py-2.5 text-sm text-[#171324] dark:text-white focus:border-[#D91B5C] dark:focus:border-[#FF2D75] focus:outline-none"
              >
                <option>General Support</option>
                <option>Installation Help</option>
                <option>Privacy &amp; Data Request</option>
                <option>Safety Concern</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="mb-1.5 block text-xs font-medium text-[#4A435C] dark:text-[#D4D1E0]"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Describe your question or issue..."
                className="w-full rounded-lg border border-[#E5DCEB] dark:border-[#2C2842] bg-[#FAF7FB] dark:bg-[#0C0B13] px-3.5 py-2.5 text-sm text-[#171324] dark:text-white placeholder-[#9893AE] focus:border-[#D91B5C] dark:focus:border-[#FF2D75] focus:outline-none"
              />
            </div>

            {error && (
              <p role="alert" className="text-xs font-medium text-[#D91B5C] dark:text-[#FF6584]">
                {error}
              </p>
            )}

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="submit"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#D91B5C] dark:bg-[#FF2D75] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#B8144C] dark:hover:bg-[#E02064]"
              >
                {SITE_CONFIG.supportEmail ? (
                  'Open Email Draft'
                ) : copied ? (
                  <>
                    <Check className="h-4 w-4" />
                    Message Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    Copy Message
                  </>
                )}
              </button>
              {copied && (
                <span className="text-xs text-[#6C6480] dark:text-[#9893AE]">
                  Your message is ready to send once support email is active.
                </span>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
