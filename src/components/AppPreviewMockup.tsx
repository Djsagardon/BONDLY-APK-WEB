import { Bell, Compass, Heart, MessageCircle, Phone, Search, ShieldCheck, User, Video } from 'lucide-react';
import { useState } from 'react';
import { BRAND_ASSETS, GENERATED_IMAGES } from '@/src/config/siteConfig';

type PreviewTab = 'discover' | 'memberId' | 'chat' | 'calls';

const PREVIEW_TABS: { id: PreviewTab; label: string }[] = [
  { id: 'discover', label: 'Discover' },
  { id: 'memberId', label: 'Member ID' },
  { id: 'chat', label: 'Chat' },
  { id: 'calls', label: 'Calls' },
];

export function AppPreviewMockup() {
  const [activeTab, setActiveTab] = useState<PreviewTab>('discover');
  const [sampleQuery, setSampleQuery] = useState('BD979241');
  const [chatFilterDemo, setChatFilterDemo] = useState('');
  const [imageFailed, setImageFailed] = useState(false);

  const containsPhoneLikeDigits = /\d{6,}/.test(chatFilterDemo.replace(/[\s-]/g, ''));

  return (
    <div className="flex flex-col items-center lg:items-end">
      <div
        role="tablist"
        aria-label="Mini Match app preview screens"
        className="mb-4 flex w-full max-w-[332px] items-center justify-between gap-1 rounded-lg border border-[#E5DCEB] dark:border-[#2C2842] bg-[#F3EDF7] dark:bg-[#141220] p-1"
      >
        {PREVIEW_TABS.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 rounded-md px-2 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#FF2D75] ${
                isActive
                  ? 'bg-white dark:bg-[#26233B] text-[#171324] dark:text-white shadow-sm'
                  : 'text-[#6C6480] dark:text-[#9893AE] hover:text-[#171324] dark:hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <div className="w-full max-w-[332px] rounded-[34px] border border-[#34304E]/30 dark:border-[#34304E] bg-[#0C0B13] p-2.5 shadow-2xl shadow-[#0C0B13]/25 dark:shadow-black/60">
        <div className="flex h-[520px] flex-col overflow-hidden rounded-[26px] bg-[#141220] text-white">
          <div className="flex items-center justify-between px-5 pt-3 pb-2 text-[11px] font-medium text-[#D4D1E0]">
            <span className="font-mono-code">9:41</span>
            <div className="h-3.5 w-16 rounded-full bg-[#0C0B13]" aria-hidden="true" />
            <span className="font-mono-code">5G</span>
          </div>

          <div className="flex items-center justify-between border-b border-[#26233B] px-4 py-2.5">
            <div className="flex items-center gap-2">
              <img
                src={BRAND_ASSETS.symbol}
                alt=""
                aria-hidden="true"
                className="h-5 w-5 object-contain"
              />
              <span className="font-display text-base font-bold tracking-tight text-white">
                {activeTab === 'discover' && 'Discover'}
                {activeTab === 'memberId' && 'Search by Member ID'}
                {activeTab === 'chat' && 'Matches & Chat'}
                {activeTab === 'calls' && 'Call Access'}
              </span>
            </div>
            <span className="text-[11px] font-medium text-[#9893AE]">
              Preview
            </span>
          </div>

          <div className="flex-1 overflow-y-auto px-4 py-3.5">
            {activeTab === 'discover' && (
              <div className="flex h-full flex-col gap-3">
                <div className="relative flex-1 overflow-hidden rounded-2xl border border-[#2C2842] bg-[#1C1A2C]">
                  {!imageFailed ? (
                    <img
                      src={GENERATED_IMAGES.communityMoment}
                      alt="Sample profile preview inside the Mini Match Discover screen"
                      referrerPolicy="no-referrer"
                      onError={() => setImageFailed(true)}
                      className="h-full w-full object-cover object-center"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#FF2D75]/20 to-[#832CE5]/20">
                      <User className="h-10 w-10 text-[#D4D1E0]" />
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0C0B13] via-[#0C0B13]/35 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-4">
                    <div className="flex items-center gap-1.5 text-xs text-[#D4D1E0]">
                      <ShieldCheck className="h-3.5 w-3.5 text-[#FF2D75]" />
                      <span>Sample profile card</span>
                    </div>
                    <p className="mt-1 font-display text-xl font-bold text-white">
                      Member Name, 25
                    </p>
                    <p className="mt-0.5 text-xs text-[#D4D1E0]">
                      City, State · Up to 5 photos
                    </p>
                    <p className="mt-2 font-mono-code text-[11px] text-[#9893AE]">
                      ID: BD••••••
                    </p>
                  </div>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setActiveTab('memberId')}
                    className="flex h-11 flex-1 items-center justify-center gap-1.5 rounded-xl border border-[#34304E] bg-[#1C1A2C] text-xs font-semibold text-[#D4D1E0] transition-colors hover:text-white"
                  >
                    <Search className="h-3.5 w-3.5" />
                    Find ID
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('chat')}
                    className="flex h-11 flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#FF2D75] text-xs font-semibold text-white transition-colors hover:bg-[#E02064]"
                  >
                    <Heart className="h-3.5 w-3.5" />
                    Match Flow
                  </button>
                </div>
              </div>
            )}

            {activeTab === 'memberId' && (
              <div className="space-y-4">
                <p className="text-xs leading-relaxed text-[#D4D1E0]">
                  Every member receives one permanent, unique ID starting with{' '}
                  <span className="font-mono-code text-white">BD</span> inside the app.
                </p>
                <div>
                  <label
                    htmlFor="preview-member-id"
                    className="mb-1.5 block text-xs font-medium text-[#9893AE]"
                  >
                    Example ID format
                  </label>
                  <div className="flex items-center gap-2 rounded-xl border border-[#34304E] bg-[#1C1A2C] px-3 py-2.5">
                    <Search className="h-4 w-4 text-[#9893AE] shrink-0" />
                    <input
                      id="preview-member-id"
                      type="text"
                      value={sampleQuery}
                      onChange={(e) => setSampleQuery(e.target.value.toUpperCase().slice(0, 10))}
                      className="w-full bg-transparent font-mono-code text-sm text-white placeholder-[#6C6480] focus:outline-none"
                      placeholder="BD979241"
                    />
                  </div>
                </div>
                <div className="rounded-xl border border-[#2C2842] bg-[#1C1A2C] p-3.5">
                  <div className="flex items-center justify-between text-xs text-[#9893AE]">
                    <span>Format check</span>
                    <span className="font-mono-code text-white">
                      {/^BD\d{6,8}$/.test(sampleQuery) ? 'Valid format' : 'BD + 6-8 digits'}
                    </span>
                  </div>
                  <div className="mt-3 border-t border-[#2C2842] pt-3">
                    <p className="text-xs font-semibold text-white">Permanent Identity</p>
                    <p className="mt-1 text-xs leading-relaxed text-[#9893AE]">
                      Each ID belongs to one member and stays permanently assigned to help prevent impersonation.
                    </p>
                  </div>
                </div>
                <p className="text-[11px] leading-relaxed text-[#9893AE]">
                  Member lookups work inside the Mini Match Android app after signing in.
                </p>
              </div>
            )}

            {activeTab === 'chat' && (
              <div className="flex h-full flex-col justify-between gap-3">
                <div className="space-y-2.5">
                  <div className="max-w-[85%] rounded-2xl rounded-tl-md border border-[#2C2842] bg-[#1C1A2C] px-3.5 py-2.5 text-xs leading-relaxed text-[#D4D1E0]">
                    Messages support sent, delivered, and seen receipts plus photo sharing.
                  </div>
                  <div className="ml-auto max-w-[85%] rounded-2xl rounded-tr-md bg-[#FF2D75] px-3.5 py-2.5 text-xs leading-relaxed text-white">
                    Keeping chats inside Mini Match protects new members from unwanted contact requests.
                  </div>
                  <div className="rounded-xl border border-[#2C2842] bg-[#1C1A2C] p-3">
                    <p className="text-[11px] font-semibold text-white">
                      Contact-Sharing Filter Demo
                    </p>
                    <p className="mt-1 text-[11px] text-[#9893AE]">
                      Try typing a 6+ digit number below to preview the safety filter for new members:
                    </p>
                    <input
                      type="text"
                      value={chatFilterDemo}
                      onChange={(e) => setChatFilterDemo(e.target.value)}
                      placeholder="Type a message or sample number..."
                      aria-label="Test Level 1 contact filter"
                      className="mt-2 w-full rounded-lg border border-[#34304E] bg-[#0C0B13] px-2.5 py-2 text-xs text-white placeholder-[#6C6480] focus:border-[#FF2D75] focus:outline-none"
                    />
                    {containsPhoneLikeDigits && (
                      <p className="mt-2 text-[11px] font-medium text-[#FFB800]">
                        Blocked at Level 1: Sharing mobile numbers unlocks at Level 2.
                      </p>
                    )}
                  </div>
                </div>
                <p className="text-[11px] text-[#9893AE]">
                  Matches can also delete sent messages for everyone.
                </p>
              </div>
            )}

            {activeTab === 'calls' && (
              <div className="space-y-3">
                <p className="text-xs leading-relaxed text-[#D4D1E0]">
                  In-app voice and video calling unlocks progressively as members build trust history.
                </p>
                <div className="rounded-xl border border-[#2C2842] bg-[#1C1A2C] p-3.5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-white">Level 1 · New Member</span>
                    <MessageCircle className="h-4 w-4 text-[#9893AE]" />
                  </div>
                  <p className="mt-1 text-xs text-[#9893AE]">
                    Discover, Member ID search, matching, and protected messaging.
                  </p>
                </div>
                <div className="rounded-xl border border-[#2C2842] bg-[#1C1A2C] p-3.5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-white">Level 2 · Member</span>
                    <Phone className="h-4 w-4 text-[#FF2D75]" />
                  </div>
                  <p className="mt-1 text-xs text-[#9893AE]">
                    Unlocks Voice Calling after 7+ days on Mini Match and 5 active days.
                  </p>
                </div>
                <div className="rounded-xl border border-[#2C2842] bg-[#1C1A2C] p-3.5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-white">Level 3 · Trusted</span>
                    <Video className="h-4 w-4 text-[#832CE5]" />
                  </div>
                  <p className="mt-1 text-xs text-[#9893AE]">
                    Unlocks Video Calling after 30+ days on Mini Match and 15 active days.
                  </p>
                </div>
                <p className="text-[11px] leading-relaxed text-[#9893AE]">
                  Voice and video calls are never recorded.
                </p>
              </div>
            )}
          </div>

          <div className="grid grid-cols-4 border-t border-[#26233B] bg-[#141220] px-2 py-2 text-[10px] font-medium text-[#9893AE]">
            <button
              type="button"
              onClick={() => setActiveTab('discover')}
              className={`flex flex-col items-center gap-0.5 py-1 transition-colors ${activeTab === 'discover' ? 'text-[#FF2D75]' : ''}`}
            >
              <Compass className="h-4 w-4" />
              <span>Discover</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('chat')}
              className={`flex flex-col items-center gap-0.5 py-1 transition-colors ${activeTab === 'chat' ? 'text-[#FF2D75]' : ''}`}
            >
              <MessageCircle className="h-4 w-4" />
              <span>Matches</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('calls')}
              className={`flex flex-col items-center gap-0.5 py-1 transition-colors ${activeTab === 'calls' ? 'text-[#FF2D75]' : ''}`}
            >
              <Bell className="h-4 w-4" />
              <span>Alerts</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('memberId')}
              className={`flex flex-col items-center gap-0.5 py-1 transition-colors ${activeTab === 'memberId' ? 'text-[#FF2D75]' : ''}`}
            >
              <User className="h-4 w-4" />
              <span>Profile</span>
            </button>
          </div>
        </div>
      </div>

      <p className="mt-3 max-w-[332px] text-center text-xs leading-relaxed text-[#6C6480] dark:text-[#9893AE]">
        Interactive app preview for illustration. Official device screenshots will appear here when published.
      </p>
    </div>
  );
}
