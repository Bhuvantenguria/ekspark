'use client';

import { ArrowLeft, Globe, Lock, Plus } from '@phosphor-icons/react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { AppShell } from '@/components/layout/AppShell';
import { useEkSparkStore } from '@/store/useEkSparkStore';

export default function OngoingChallengesPage() {
  const router = useRouter();
  const [filter, setFilter] = useState<'All' | 'Public' | 'Private'>('All');
  const challenges = useEkSparkStore((s) => s.ongoingChallenges);
  const joinSample = useEkSparkStore((s) => s.joinSampleChallenge);
  const requestJoin = useEkSparkStore((s) => s.requestToJoinChallenge);
  const withdrawJoin = useEkSparkStore((s) => s.withdrawJoinRequest);
  const openModal = useEkSparkStore((s) => s.openModal);

  const visible = challenges.filter((c) => (filter === 'All' ? true : c.visibility === filter));

  return (
    <AppShell title="Ongoing challenges" maxMainWidth="wide">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <Link href="/together" className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[var(--link)]">
          <ArrowLeft size={16} weight="bold" /> Back to Together
        </Link>
        <button
          type="button"
          onClick={() => openModal('startTogether')}
          className="inline-flex h-10 items-center gap-1.5 rounded-full bg-[var(--brand)] px-5 text-[14px] font-semibold text-[var(--on-brand)] cursor-pointer"
        >
          <Plus size={15} weight="bold" /> Create challenge
        </button>
      </div>

      <div className="mb-5 inline-flex rounded-full border border-[var(--line)] bg-[var(--surface)] p-1">
        {(['All', 'Public', 'Private'] as const).map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFilter(f)}
            className={`h-8 rounded-full px-4 text-[13px] font-semibold cursor-pointer ${
              filter === f ? 'bg-[var(--bg)] text-[var(--ink)]' : 'text-[var(--muted)]'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {visible.map((c) => (
          <div key={c.id} className="rounded-[21px] border border-[var(--line)] bg-[var(--card)] p-5 flex flex-col justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-[12px] font-semibold mb-2">
                <span className="inline-flex items-center gap-1 rounded-full bg-[var(--surface)] px-2.5 py-0.5 text-[var(--ink)]">
                  {c.visibility === 'Public' ? <Globe size={12} className="text-[var(--link)]" /> : <Lock size={12} className="text-[var(--reward)]" />}
                  {c.visibility}
                </span>
                {c.sample && <span className="rounded-full bg-[var(--tint)] px-2.5 py-0.5 text-[var(--link)]">Sample</span>}
                <span className="text-[var(--muted)]">Day {c.day} of {c.totalDays}</span>
              </div>
              <h3 className="text-[20px] font-bold">{c.name}</h3>
              <p className="mt-1 text-[14px] text-[var(--muted)]">{c.summary}</p>
              <div className="mt-3 text-[13px] font-medium text-[var(--muted)] tabular-nums">
                {c.memberCount}/{c.maxMembers} members
              </div>
            </div>

            <div className="flex items-center gap-2">
              {c.visibility === 'Public' ? (
                <button
                  type="button"
                  onClick={() => {
                    const id = joinSample(c.id);
                    router.push(`/together/${id}`);
                  }}
                  className="h-10 rounded-full bg-[var(--brand)] px-5 text-[13px] font-semibold text-[var(--on-brand)] cursor-pointer"
                >
                  {c.sample ? 'Join sample' : 'Join challenge'}
                </button>
              ) : c.requested ? (
                <>
                  <span className="inline-flex h-10 items-center rounded-full bg-[var(--tint)] px-4 text-[13px] font-semibold text-[var(--link)]">
                    Pending approval
                  </span>
                  <button
                    type="button"
                    onClick={() => withdrawJoin(c.id)}
                    className="h-10 rounded-full border border-[var(--line)] px-4 text-[13px] font-semibold text-[var(--muted)] cursor-pointer"
                  >
                    Withdraw
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  onClick={() => requestJoin(c.id)}
                  className="h-10 rounded-full bg-[var(--surface)] border border-[var(--line)] px-5 text-[13px] font-semibold hover:border-[var(--link)]/50 cursor-pointer"
                >
                  Request to join
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
      <p className="mt-5 text-[12px] text-[var(--muted)]">
        Demo directory. Production API routes for group approvals and discovery are pending contract approval.
      </p>
    </AppShell>
  );
}
