'use client';

import {
  ArrowsClockwise,
  Crown,
  DeviceMobile,
  EyeSlash,
  Moon,
  PencilSimple,
  Sun,
  Trophy,
  UserPlus,
} from '@phosphor-icons/react';
import Link from 'next/link';
import { AppShell } from '@/components/layout/AppShell';
import { useEkSparkStore } from '@/store/useEkSparkStore';

export default function SettingsPage() {
  const theme = useEkSparkStore((s) => s.theme);
  const demoMode = useEkSparkStore((s) => s.demoMode);
  const isPlus = useEkSparkStore((s) => s.isPlus);
  const hideFromRankings = useEkSparkStore((s) => s.hideFromRankings);
  const toggleTheme = useEkSparkStore((s) => s.toggleTheme);
  const toggleHide = useEkSparkStore((s) => s.toggleHideFromRankings);
  const openModal = useEkSparkStore((s) => s.openModal);

  return (
    <AppShell title="Settings">
      <div className="flex flex-col gap-4">
        {/* Preview Accounts */}
        <section className="rounded-[19px] border border-[var(--line)] bg-[var(--card)] p-5">
          <h2 className="font-bold text-[16px] mb-1">Preview accounts</h2>
          <p className="text-[13px] text-[var(--muted)] mb-3">
            Currently viewing <strong>{demoMode === 'new' ? 'Sam · New member' : 'Maya · Active member'}</strong>.
          </p>
          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={() => openModal('demoSwitch')}
              className="inline-flex h-10 items-center gap-2 rounded-full bg-[var(--surface)] border border-[var(--line)] px-4 text-[13px] font-semibold cursor-pointer"
            >
              <ArrowsClockwise size={16} /> Switch demo account
            </button>
            <Link
              href="/mobile"
              className="inline-flex h-10 items-center gap-2 rounded-full bg-[var(--surface)] border border-[var(--line)] px-4 text-[13px] font-semibold"
            >
              <DeviceMobile size={16} /> Preview phone layout
            </Link>
          </div>
        </section>

        {/* Subscription */}
        <section className="rounded-[19px] border border-[var(--line)] bg-[var(--card)] p-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-bold text-[16px] flex items-center gap-2">
              <Crown size={18} weight="fill" className="text-[var(--reward)]" />
              Subscription
            </h2>
            <p className="text-[13px] text-[var(--muted)]">
              {isPlus ? 'EkSpark Plus demo is active.' : 'Free plan · Preview Plus features with no card.'}
            </p>
          </div>
          <Link
            href="/plans"
            className="h-10 inline-flex items-center rounded-full bg-[var(--brand)] px-5 text-[13px] font-semibold text-[var(--on-brand)]"
          >
            {isPlus ? 'Manage EkSpark Plus' : 'View Free and Plus plans'}
          </Link>
        </section>

        {/* Preferences */}
        <section className="rounded-[19px] border border-[var(--line)] bg-[var(--card)] divide-y divide-[var(--line)]">
          <button
            type="button"
            onClick={toggleTheme}
            className="flex w-full items-center justify-between px-5 py-4 text-left hover:bg-[var(--surface)]/50 cursor-pointer"
          >
            <span className="flex items-center gap-3 font-semibold text-[14px]">
              {theme === 'dark' ? <Sun size={19} /> : <Moon size={19} />}
              {theme === 'dark' ? 'Switch to Paper theme (Light)' : 'Switch to Midnight theme (Dark)'}
            </span>
            <span className="text-[12px] font-bold text-[var(--link)] capitalize">{theme}</span>
          </button>

          <button
            type="button"
            onClick={toggleHide}
            className="flex w-full items-center justify-between px-5 py-4 text-left hover:bg-[var(--surface)]/50 cursor-pointer"
          >
            <span className="flex items-center gap-3 font-semibold text-[14px]">
              <EyeSlash size={19} />
              Hide me from rankings
            </span>
            <span className={`rounded-full px-2.5 py-0.5 text-[12px] font-bold ${hideFromRankings ? 'bg-[var(--tint)] text-[var(--link)]' : 'bg-[var(--surface)] text-[var(--muted)]'}`}>
              {hideFromRankings ? 'On' : 'Off'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => openModal('editProfile')}
            className="flex w-full items-center justify-between px-5 py-4 text-left hover:bg-[var(--surface)]/50 cursor-pointer"
          >
            <span className="flex items-center gap-3 font-semibold text-[14px]">
              <PencilSimple size={19} />
              Edit profile
            </span>
          </button>

          <button
            type="button"
            onClick={() => openModal('inviteFriends')}
            className="flex w-full items-center justify-between px-5 py-4 text-left hover:bg-[var(--surface)]/50 cursor-pointer"
          >
            <span className="flex items-center gap-3 font-semibold text-[14px]">
              <UserPlus size={19} />
              Invite friends
            </span>
          </button>
        </section>

        {/* Preview Controls */}
        <section className="rounded-[19px] border border-[var(--line)] bg-[var(--card)] p-5">
          <h2 className="font-bold text-[16px] mb-3">Preview controls</h2>
          <div className="flex flex-wrap gap-2.5">
            <Link href="/welcome" className="h-9 inline-flex items-center rounded-full border border-[var(--line)] px-4 text-[13px] font-semibold hover:bg-[var(--surface)]">
              First-time welcome
            </Link>
            <Link href="/login" className="h-9 inline-flex items-center rounded-full border border-[var(--line)] px-4 text-[13px] font-semibold hover:bg-[var(--surface)]">
              Returning login
            </Link>
            <button
              type="button"
              onClick={() =>
                openModal('win', {
                  title: 'Consistency streak!',
                  subtitle: 'You showed up 7 days in a row. Small steps compound quietly.',
                  canShare: true,
                })
              }
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[var(--line)] px-4 text-[13px] font-semibold hover:bg-[var(--surface)] cursor-pointer"
            >
              <Trophy size={15} className="text-[var(--reward)]" /> Preview a win
            </button>
          </div>
          <p className="mt-4 text-[12px] text-[var(--muted)]">
            Private prototype · Use sample data only. Changes are stored in this browser (`localStorage`).
          </p>
        </section>
      </div>
    </AppShell>
  );
}
