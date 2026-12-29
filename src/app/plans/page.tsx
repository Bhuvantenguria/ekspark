'use client';

import { Check, Crown } from '@phosphor-icons/react';
import { AppShell } from '@/components/layout/AppShell';
import { useEkSparkStore } from '@/store/useEkSparkStore';

export default function PlansPage() {
  const isPlus = useEkSparkStore((s) => s.isPlus);
  const billingCycle = useEkSparkStore((s) => s.billingCycle);
  const setPlus = useEkSparkStore((s) => s.setPlus);
  const setBillingCycle = useEkSparkStore((s) => s.setBillingCycle);

  return (
    <AppShell title="Subscription" maxMainWidth="wide">
      <div className="mb-6 rounded-[24px] border border-[var(--reward)]/35 bg-[var(--card)] p-6 sm:p-8">
        <div className="inline-flex items-center gap-1.5 font-mono text-[12px] font-bold uppercase tracking-wider text-[var(--reward)]">
          <Crown size={16} weight="fill" /> EKSPARK PLUS
        </div>
        <h2 className="mt-2 text-[32px] sm:text-[40px] font-bold tracking-[-0.03em] leading-tight">
          Go further with Mentor.
        </h2>
        <p className="mt-2 text-[15px] text-[var(--muted)]">
          Proposed India pricing · Demo only — no payment or card is required.
        </p>

        {/* Billing Toggle */}
        <div className="mt-5 inline-flex items-center gap-1 rounded-full border border-[var(--line)] bg-[var(--surface)] p-1">
          <button
            type="button"
            onClick={() => setBillingCycle('monthly')}
            className={`h-9 rounded-full px-4 text-[13px] font-semibold cursor-pointer ${
              billingCycle === 'monthly' ? 'bg-[var(--bg)] text-[var(--ink)]' : 'text-[var(--muted)]'
            }`}
          >
            Monthly
          </button>
          <button
            type="button"
            onClick={() => setBillingCycle('yearly')}
            className={`h-9 rounded-full px-4 text-[13px] font-semibold cursor-pointer ${
              billingCycle === 'yearly' ? 'bg-[var(--bg)] text-[var(--ink)]' : 'text-[var(--muted)]'
            }`}
          >
            Yearly · Save ₹189
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Free */}
        <div className="rounded-[21px] border border-[var(--line)] bg-[var(--card)] p-6 flex flex-col">
          <div className="text-[14px] font-bold text-[var(--muted)]">Free</div>
          <div className="mt-2 text-[36px] font-bold tabular-nums">₹0</div>
          <ul className="mt-5 flex flex-col gap-2.5 text-[14px] flex-1">
            {[
              'Spark feed, Friends & Messages',
              'Daily tasks, calendar & private notes',
              'Solo focus timer & Group focus rooms',
              'Mentor “Plan my day” preview',
              '12-week habit contribution heatmaps',
            ].map((item) => (
              <li key={item} className="flex items-start gap-2">
                <Check size={17} weight="bold" className="mt-0.5 text-[var(--link)] shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <button
            type="button"
            disabled={!isPlus}
            onClick={() => setPlus(false)}
            className="mt-6 h-11 rounded-full border border-[var(--line)] text-[14px] font-semibold disabled:opacity-50 cursor-pointer"
          >
            {isPlus ? 'Switch to Free (demo)' : 'Current plan'}
          </button>
        </div>

        {/* EkSpark Plus */}
        <div className="rounded-[21px] border-2 border-[var(--reward)]/60 bg-[var(--card)] p-6 flex flex-col">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-[14px] font-bold text-[var(--reward)]">
              <Crown size={16} weight="fill" /> EkSpark Plus
            </span>
            {isPlus && (
              <span className="rounded-full bg-[var(--tint)] px-2.5 py-0.5 text-[11px] font-bold text-[var(--link)]">
                Active demo
              </span>
            )}
          </div>
          <div className="mt-2 flex items-baseline gap-1.5">
            <span className="text-[36px] font-bold tabular-nums">
              {billingCycle === 'monthly' ? '₹99' : '₹999'}
            </span>
            <span className="text-[14px] text-[var(--muted)]">
              {billingCycle === 'monthly' ? '/ month' : '/ year · ₹83.25 a month, billed yearly'}
            </span>
          </div>
          <ul className="mt-5 flex flex-col gap-2.5 text-[14px] flex-1">
            {[
              'Everything in Free',
              'AI Mentor Goal Breakdown & Weekly Review',
              'Custom guided journal templates',
              '26-week habit contribution heatmaps',
              'Gold Plus profile badge (demo)',
            ].map((item) => (
              <li key={item} className="flex items-start gap-2">
                <Check size={17} weight="bold" className="mt-0.5 text-[var(--reward)] shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={() => setPlus(!isPlus)}
            className="mt-6 h-11 rounded-full bg-[var(--brand)] text-[14px] font-semibold text-[var(--on-brand)] hover:bg-[var(--brand-hover)] cursor-pointer"
          >
            {isPlus ? 'Deactivate Plus demo' : 'Preview Plus — Activate demo'}
          </button>
        </div>
      </div>

      <p className="mt-5 text-[12px] text-[var(--muted)]">
        API contract note: `GET /api/v1/plans` currently returns the backend Prime snapshot (`code: &quot;prime&quot;`, `amount_minor: 14900`, `currency: &quot;INR&quot;` = ₹149/month). The UI above mirrors the prototype pricing preview (₹99/mo or ₹999/yr).
      </p>
    </AppShell>
  );
}
