import { Lock } from 'lucide-react';
import { useEffect, useState } from 'react';
import { SITE_CONFIG } from '@/src/config/siteConfig';

interface CommunityStats {
  totalMembers: number | null;
  activeMembers: number | null;
  totalMatches: number | null;
  updatedAt: string | null;
}

type StatsStatus = 'idle' | 'loading' | 'loaded' | 'unavailable';

export function LiveStatsSection() {
  const [status, setStatus] = useState<StatsStatus>(
    SITE_CONFIG.publicStatsUrl ? 'loading' : 'unavailable'
  );
  const [stats, setStats] = useState<CommunityStats>({
    totalMembers: null,
    activeMembers: null,
    totalMatches: null,
    updatedAt: null,
  });

  useEffect(() => {
    if (!SITE_CONFIG.publicStatsUrl) {
      setStatus('unavailable');
      return;
    }

    let cancelled = false;
    async function loadStats() {
      try {
        const res = await fetch(SITE_CONFIG.publicStatsUrl, {
          headers: { Accept: 'application/json' },
        });
        if (!res.ok) {
          if (!cancelled) setStatus('unavailable');
          return;
        }
        const data = await res.json();
        const totalMembers =
          typeof data?.totalMembers === 'number' && data.totalMembers >= 0
            ? Math.floor(data.totalMembers)
            : null;
        const activeMembers =
          typeof data?.activeMembers === 'number' && data.activeMembers >= 0
            ? Math.floor(data.activeMembers)
            : null;
        const totalMatches =
          typeof data?.totalMatches === 'number' && data.totalMatches >= 0
            ? Math.floor(data.totalMatches)
            : null;

        if (totalMembers === null && activeMembers === null && totalMatches === null) {
          if (!cancelled) setStatus('unavailable');
          return;
        }

        if (!cancelled) {
          setStats({
            totalMembers,
            activeMembers,
            totalMatches,
            updatedAt: typeof data?.updatedAt === 'string' ? data.updatedAt : null,
          });
          setStatus('loaded');
        }
      } catch {
        if (!cancelled) setStatus('unavailable');
      }
    }

    loadStats();
    return () => {
      cancelled = true;
    };
  }, []);

  const metrics = [
    {
      label: 'Registered Members',
      value: stats.totalMembers,
      note: 'Total members who have joined Mini Match.',
    },
    {
      label: 'Active Members',
      value: stats.activeMembers,
      note: 'Members recently active in the community.',
    },
    {
      label: 'Matches & Connections',
      value: stats.totalMatches,
      note: 'Mutual connections formed inside the app.',
    },
  ];

  const formatMetric = (value: number | null) => {
    if (status === 'loading') return '...';
    if (status !== 'loaded' || value === null) return '—';
    return value.toLocaleString('en-US');
  };

  return (
    <section
      id="statistics"
      className="border-b border-[#E5DCEB] dark:border-[#1E1B2E] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold text-[#D91B5C] dark:text-[#FF2D75]">
            Community
          </p>
          <h2 className="mt-2 font-display text-[clamp(1.75rem,3vw,2.5rem)] font-bold tracking-tight text-[#171324] dark:text-white">
            Real numbers only. Never estimated.
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#4A435C] dark:text-[#D4D1E0]">
            We only display verified, anonymous community totals. Personal member information is never shared publicly.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-3">
          {metrics.map((metric) => (
            <div
              key={metric.label}
              className="rounded-2xl border border-[#E5DCEB] dark:border-[#2C2842] bg-white dark:bg-[#141220] p-6"
            >
              <p className="text-xs font-medium text-[#6C6480] dark:text-[#9893AE]">
                {metric.label}
              </p>
              <p className="mt-3 font-mono-code text-3xl font-semibold tracking-tight text-[#171324] dark:text-white sm:text-4xl">
                {formatMetric(metric.value)}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-[#6C6480] dark:text-[#9893AE]">
                {metric.note}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-6 flex items-start gap-3 rounded-2xl border border-[#E5DCEB] dark:border-[#2C2842] bg-[#F3EDF7]/60 dark:bg-[#141220] p-5 text-sm leading-relaxed text-[#4A435C] dark:text-[#D4D1E0]">
          <Lock className="mt-0.5 h-4 w-4 text-[#D91B5C] dark:text-[#FF2D75] shrink-0" />
          <p>
            {status === 'loaded' && stats.updatedAt ? (
              <>
                Community totals last updated on{' '}
                {new Date(stats.updatedAt).toLocaleDateString('en-US', { dateStyle: 'medium' })}.
              </>
            ) : (
              <>
                Live community numbers are not publicly available right now. We display dashes rather than placeholder figures until verified totals are published.
              </>
            )}
          </p>
        </div>
      </div>
    </section>
  );
}
