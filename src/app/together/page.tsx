'use client';

import {
  Check,
  Gift,
  Globe,
  Lock,
  Plus,
  UsersThree,
} from '@phosphor-icons/react';
import Link from 'next/link';
import { useState } from 'react';
import { AppShell } from '@/components/layout/AppShell';
import { Avatar } from '@/components/layout/Avatar';
import { TOGETHER_TEMPLATES } from '@/data/seedData';
import { useEkSparkStore } from '@/store/useEkSparkStore';

export default function TogetherPage() {
  const [tab, setTab] = useState<'active' | 'finished'>('active');
  const demoMode = useEkSparkStore((s) => s.demoMode);
  const plans = useEkSparkStore((s) => s.togetherPlans);
  const people = useEkSparkStore((s) => s.people);
  const me = useEkSparkStore((s) => s.getMe());
  const habits = useEkSparkStore((s) => s.habits);
  const tasks = useEkSparkStore((s) => s.tasks);
  const toggleHabit = useEkSparkStore((s) => s.toggleHabitToday);
  const toggleTask = useEkSparkStore((s) => s.toggleTask);
  const toggleCheckIn = useEkSparkStore((s) => s.toggleTogetherCheckIn);
  const openModal = useEkSparkStore((s) => s.openModal);
  const inviteAccepted = useEkSparkStore((s) => s.inviteAccepted);
  const inviteDeclined = useEkSparkStore((s) => s.inviteDeclined);
  const pendingRequests = useEkSparkStore((s) => s.pendingJoinRequests);
  const respondJoinRequest = useEkSparkStore((s) => s.respondJoinRequest);

  const visiblePlans = plans.filter((p) => p.status === tab);
  const activeCount = plans.filter((p) => p.status === 'active').length;
  const finishedCount = plans.filter((p) => p.status === 'finished').length;
  const openPending = pendingRequests.filter((r) => r.status === 'pending');

  // Fresh Sam onboarding state — pixel-matched to final_step_94.png!
  if (demoMode === 'new' && plans.length === 0) {
    return (
      <AppShell title="Together" maxMainWidth="wide">
        <div className="mb-4 flex items-center gap-3">
          <Link
            href="/together/ongoing"
            className="inline-flex items-center gap-1.5 text-[14px] font-bold text-[var(--link)] hover:underline"
          >
            <Globe size={18} /> Ongoing
          </Link>
        </div>

        <div className="max-w-[660px]">
          <div className="relative overflow-hidden rounded-[21px] border border-[var(--line)] bg-[#0b2722] p-7 sm:p-9 text-white">
            <div
              className="absolute inset-0 bg-cover bg-center opacity-85"
              style={{ backgroundImage: 'url(/images/hero-mountain.jpg)' }}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#07201c]/90 via-[#07201c]/55 to-transparent" />
            <div className="relative z-10 max-w-[420px]">
              <div className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#5cf7c4] mb-3">
                <UsersThree size={17} weight="fill" /> Together
              </div>
              <h2 className="text-[32px] sm:text-[38px] font-bold leading-[1.08] tracking-[-0.03em]">
                One small habit. One good friend.
              </h2>
              <p className="mt-3 text-[15px] leading-[22px] text-white/85">
                Try a 20-minute walk. Check in at your own pace and cheer each other on.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => openModal('startTogether', { type: 'Habit', name: 'Morning walk', items: ['Walk for 20 minutes'] })}
                  className="h-11 rounded-full bg-[var(--brand)] px-6 text-[14px] font-bold text-[var(--on-brand)] hover:bg-[var(--brand-hover)] cursor-pointer"
                >
                  Start a walk
                </button>
                <button
                  type="button"
                  onClick={() => openModal('startTogether')}
                  className="h-11 rounded-full border border-white/30 bg-black/25 px-6 text-[14px] font-semibold text-white backdrop-blur-xs hover:bg-black/40 cursor-pointer"
                >
                  Custom plan
                </button>
              </div>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-4 rounded-[16px] border border-[var(--line)] bg-[var(--card)] px-5 py-4">
            <button
              type="button"
              onClick={() => openModal('editHabit')}
              className="inline-flex items-center gap-1.5 text-[14px] font-bold text-[var(--link)] hover:underline cursor-pointer"
            >
              <Plus size={16} weight="bold" /> Add a solo habit
            </button>
            <Link
              href="/together/ongoing"
              className="inline-flex items-center gap-1.5 text-[14px] font-bold text-[var(--link)] hover:underline"
            >
              <Gift size={16} /> Explore challenges
            </Link>
          </div>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell
      title="Together"
      aside={
        <>
          {/* Pending Join Requests (Maya creator approval test) */}
          {demoMode === 'full' && openPending.length > 0 && (
            <div className="rounded-[19px] border border-[var(--link)]/45 bg-[var(--tint)]/35 p-4">
              <div className="text-[12px] font-bold uppercase tracking-wide text-[var(--link)]">Join request</div>
              {openPending.map((req) => (
                <div key={req.planId} className="mt-2">
                  <div className="text-[14px] font-bold">Sam Nair requested access</div>
                  <div className="mt-2.5 flex gap-2">
                    <button
                      type="button"
                      onClick={() => respondJoinRequest(req.planId, 'approved')}
                      className="h-9 flex-1 rounded-full bg-[var(--brand)] text-[13px] font-semibold text-[var(--on-brand)] cursor-pointer"
                    >
                      Approve
                    </button>
                    <button
                      type="button"
                      onClick={() => respondJoinRequest(req.planId, 'declined')}
                      className="h-9 flex-1 rounded-full border border-[var(--line)] text-[13px] font-semibold cursor-pointer"
                    >
                      Decline
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Invitation · Sample */}
          {!inviteAccepted && !inviteDeclined && (
            <div className="rounded-[19px] border border-[var(--line)] bg-[var(--card)] p-4">
              <div className="text-[12px] font-semibold text-[var(--link)]">Invitation · Sample</div>
              <div className="mt-1 font-bold text-[16px]">Weekend escapes</div>
              <p className="mt-0.5 text-[13px] text-[var(--muted)]">Aditi Rao · 3 places</p>
              <Link
                href="/together/request"
                className="mt-3 inline-flex h-9 items-center rounded-full bg-[var(--surface)] border border-[var(--line)] px-4 text-[13px] font-semibold hover:border-[var(--link)]/50"
              >
                View invite
              </Link>
            </div>
          )}

          {/* 6 Start together templates */}
          <div className="rounded-[19px] border border-[var(--line)] bg-[var(--card)] p-4">
            <div className="mb-3 font-bold text-[15px]">Start together</div>
            <div className="flex flex-col gap-1.5">
              {TOGETHER_TEMPLATES.map((tpl) => (
                <button
                  key={tpl.type}
                  type="button"
                  onClick={() => openModal('startTogether', tpl)}
                  className="flex flex-col rounded-[12px] border border-[var(--line)]/60 bg-[var(--surface)]/45 px-3 py-2.5 text-left hover:border-[var(--link)]/50 transition-colors cursor-pointer"
                >
                  <span className="text-[11px] font-bold uppercase tracking-wide text-[var(--link)]">{tpl.type}</span>
                  <span className="text-[14px] font-semibold text-[var(--ink)]">{tpl.name}</span>
                </button>
              ))}
            </div>
          </div>
        </>
      }
    >
      {/* Top Action Bar & Tabs */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex items-center gap-1 rounded-full border border-[var(--line)] bg-[var(--surface)] p-1">
          <button
            type="button"
            onClick={() => setTab('active')}
            className={`h-8 rounded-full px-4 text-[13px] font-semibold cursor-pointer ${
              tab === 'active' ? 'bg-[var(--bg)] text-[var(--ink)]' : 'text-[var(--muted)]'
            }`}
          >
            Active · {activeCount}
          </button>
          <button
            type="button"
            onClick={() => setTab('finished')}
            className={`h-8 rounded-full px-4 text-[13px] font-semibold cursor-pointer ${
              tab === 'finished' ? 'bg-[var(--bg)] text-[var(--ink)]' : 'text-[var(--muted)]'
            }`}
          >
            Finished · {finishedCount}
          </button>
          <Link
            href="/together/prizes"
            className="inline-flex h-8 items-center gap-1 rounded-full px-3.5 text-[13px] font-bold text-[var(--reward)] hover:bg-[var(--bg)]/50"
          >
            <Gift size={14} weight="fill" /> Prizes
          </Link>
        </div>

        <div className="flex items-center gap-2">
          <Link
            href="/together/ongoing"
            className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--surface)] px-4 text-[13px] font-semibold hover:border-[var(--link)]/50"
          >
            <Globe size={16} className="text-[var(--link)]" /> Ongoing
          </Link>
          <button
            type="button"
            onClick={() => openModal('startTogether')}
            className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[var(--brand)] px-4 text-[13px] font-semibold text-[var(--on-brand)] hover:bg-[var(--brand-hover)] cursor-pointer"
          >
            <Plus size={15} weight="bold" /> Create
          </button>
        </div>
      </div>

      {/* Plans List */}
      {visiblePlans.length === 0 ? (
        <div className="rounded-[19px] border border-[var(--line)] bg-[var(--card)] p-10 text-center text-[14px] text-[var(--muted)]">
          No {tab} plans yet.
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {visiblePlans.map((plan) => {
            const doneTodayCount = plan.members.filter((m) => m.doneToday).length;
            const myMember = plan.members.find((m) => m.personId === me.id);
            return (
              <div key={plan.id} className="rounded-[21px] border border-[var(--line)] bg-[var(--card)] p-5">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2 text-[12px] font-semibold">
                      <span className="rounded-full bg-[var(--tint)] px-2.5 py-0.5 text-[var(--link)]">{plan.type}</span>
                      <span className="text-[var(--muted)]">Day {plan.day} of {plan.totalDays}</span>
                      <span className="inline-flex items-center gap-1 text-[var(--muted)]">
                        {plan.visibility === 'Private' ? <Lock size={12} /> : <Globe size={12} />}
                        {plan.visibility}
                      </span>
                    </div>
                    <Link href={`/together/${plan.id}`} className="mt-1.5 block text-[21px] font-bold hover:text-[var(--link)] transition-colors">
                      {plan.name}
                    </Link>
                    <p className="mt-0.5 text-[14px] text-[var(--muted)]">{plan.description}</p>
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleCheckIn(plan.id)}
                    className={`inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full px-4 text-[13px] font-semibold transition-colors cursor-pointer ${
                      myMember?.doneToday
                        ? 'bg-[var(--tint)] text-[var(--link)] border border-[var(--link)]/40'
                        : 'bg-[var(--brand)] text-[var(--on-brand)] hover:bg-[var(--brand-hover)]'
                    }`}
                  >
                    {myMember?.doneToday && <Check size={15} weight="bold" />}
                    <span>{myMember?.doneToday ? 'Checked in' : 'Check in'}</span>
                  </button>
                </div>

                {/* Members avatar strip + progress */}
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--line)]/60 pt-3.5">
                  <div className="flex items-center gap-3">
                    <div className="flex -space-x-2">
                      {plan.members.slice(0, 5).map((m) => {
                        const person = people.find((p) => p.id === m.personId);
                        return (
                          <Avatar
                            key={m.personId}
                            index={person?.avatarIndex ?? 0}
                            name={person?.name ?? m.personId}
                            size={28}
                            className={`ring-2 ${m.doneToday ? 'ring-[var(--brand)]' : 'ring-[var(--bg)]'}`}
                          />
                        );
                      })}
                    </div>
                    <span className="text-[13px] font-medium text-[var(--muted)] tabular-nums">
                      <strong className="text-[var(--ink)]">{doneTodayCount}/{plan.members.length}</strong> done today
                      {plan.bookmarkPage !== undefined && ` · Page ${plan.bookmarkPage}/${plan.totalPages ?? 96}`}
                    </span>
                  </div>

                  <Link href={`/together/${plan.id}`} className="text-[13px] font-semibold text-[var(--link)] hover:underline">
                    Open plan →
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Mobile combined Daily Habits & Today's Plan preview matching mobile Together tab spec */}
      <div className="mt-6 flex flex-col gap-4 md:hidden">
        {habits.length > 0 && (
          <div className="rounded-[19px] border border-[var(--line)] bg-[var(--card)] p-4">
            <div className="mb-2.5 flex items-center justify-between">
              <h3 className="font-bold text-[15px]">Daily habits</h3>
              <span className="text-[12px] font-bold text-[var(--link)] tabular-nums">
                {habits.filter((h) => h.doneToday).length} / {habits.length}
              </span>
            </div>
            <div className="flex flex-col gap-2">
              {habits.map((h) => (
                <button key={h.id} type="button" onClick={() => toggleHabit(h.id)} className="flex items-center gap-2.5 text-left">
                  <span className={`flex h-5 w-5 items-center justify-center rounded-full border ${h.doneToday ? 'bg-[var(--brand)] border-[var(--brand)] text-[var(--on-brand)]' : 'border-[var(--line)]'}`}>
                    {h.doneToday && <Check size={12} weight="bold" />}
                  </span>
                  <span className="text-[14px] font-medium">{h.title}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {tasks.filter((t) => t.date === '2026-12-29').length > 0 && (
          <div className="rounded-[19px] border border-[var(--line)] bg-[var(--card)] p-4">
            <div className="mb-2.5 flex items-center justify-between">
              <h3 className="font-bold text-[15px]">Today’s plan</h3>
              <span className="text-[12px] text-[var(--muted)] tabular-nums">
                {tasks.filter((t) => t.date === '2026-12-29' && t.done).length} of {tasks.filter((t) => t.date === '2026-12-29').length} done
              </span>
            </div>
            <div className="flex flex-col gap-2">
              {tasks.filter((t) => t.date === '2026-12-29').map((t) => (
                <button key={t.id} type="button" onClick={() => toggleTask(t.id)} className="flex items-center gap-2.5 text-left">
                  <span className={`flex h-5 w-5 items-center justify-center rounded-full border ${t.done ? 'bg-[var(--brand)] border-[var(--brand)] text-[var(--on-brand)]' : 'border-[var(--line)]'}`}>
                    {t.done && <Check size={12} weight="bold" />}
                  </span>
                  <span className={`text-[14px] ${t.done ? 'line-through text-[var(--muted)]' : ''}`}>{t.title}</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </AppShell>
  );
}
