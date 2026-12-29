'use client';

import { ArrowLeft, CheckCircle, Lock } from '@phosphor-icons/react';
import Link from 'next/link';
import { AppShell } from '@/components/layout/AppShell';
import { PrizeArtwork } from '@/components/prizes/PrizeArtwork';
import { useEkSparkStore } from '@/store/useEkSparkStore';

export default function PrizesPage() {
  const prizes = useEkSparkStore((s) => s.prizes);
  const toggleUnlock = useEkSparkStore((s) => s.togglePrizeUnlock);
  const unlockedCount = prizes.filter((p) => p.unlocked).length;

  return (
    <AppShell title="Reward Vault" maxMainWidth="wide">
      <div className="mb-4">
        <Link href="/together" className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[var(--link)]">
          <ArrowLeft size={16} weight="bold" /> Back to Together
        </Link>
      </div>

      {/* Arcade Vault Header */}
      <div className="mb-6 rounded-[24px] border border-[var(--line)] bg-[var(--card)] p-6 sm:p-8">
        <div className="font-mono text-[12px] font-bold uppercase tracking-[0.14em] text-[var(--reward)]">
          EKSPARK / REWARD VAULT
        </div>
        <h2 className="mt-2 text-[34px] sm:text-[52px] font-black italic leading-[0.98] tracking-[-0.03em] text-[var(--ink)]">
          Questionable rewards
        </h2>
        <p className="mt-3 text-[16px] text-[var(--muted)]">
          Your discipline. Our bad influence. <strong className="text-[var(--ink)] tabular-nums">{unlockedCount} / {prizes.length} unlocked</strong> · Virtual gifts only
        </p>
      </div>

      {/* 7 Perforated Pastel Tickets */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {prizes.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => toggleUnlock(p.id)}
            className="prize-ticket flex items-center justify-between gap-4 p-5 sm:p-6 text-left transition-transform hover:-translate-y-0.5 cursor-pointer"
            style={{ backgroundColor: p.bg }}
          >
            <span className="prize-ticket-notch -left-3" aria-hidden="true" />
            <span className="prize-ticket-notch -right-3" aria-hidden="true" />

            <div className="pl-2 min-w-0">
              <div className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#101721]/70">
                {p.dropCode} · {p.challenge}
              </div>
              <div className="mt-1 text-[24px] font-black italic leading-tight text-[#101721]">
                {p.title}
              </div>
              <p className="mt-1 text-[13px] font-medium text-[#101721]/80">{p.subtitle}</p>
              <div className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-[#101721] px-3 py-1 text-[11px] font-bold text-white">
                {p.unlocked ? (
                  <>
                    <CheckCircle size={13} weight="fill" className="text-[#00E6A0]" />
                    Unlocked (click to toggle)
                  </>
                ) : (
                  <>
                    <Lock size={12} />
                    {p.rule}
                  </>
                )}
              </div>
            </div>

            <div className={`shrink-0 pr-1 transition-all ${p.unlocked ? 'scale-105' : 'opacity-85'}`}>
              <PrizeArtwork id={p.id} />
            </div>
          </button>
        ))}
      </div>
      <p className="mt-5 text-[12px] text-[var(--muted)]">
        Virtual prototype collectibles only — no physical delivery is implied. Tap any ticket to preview unlocked state.
      </p>
    </AppShell>
  );
}
