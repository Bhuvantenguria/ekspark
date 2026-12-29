'use client';

import { Check, Crown, Fire, Plus } from '@phosphor-icons/react';
import Link from 'next/link';
import { AppShell } from '@/components/layout/AppShell';
import { SpaceTabs } from '@/components/SpaceTabs';
import { HabitHeatmap } from '@/components/charts/HabitHeatmap';
import { useEkSparkStore } from '@/store/useEkSparkStore';

export default function HabitsPage() {
  const me = useEkSparkStore((s) => s.getMe());
  const habits = useEkSparkStore((s) => s.habits);
  const isPlus = useEkSparkStore((s) => s.isPlus);
  const toggleHabit = useEkSparkStore((s) => s.toggleHabitToday);
  const openModal = useEkSparkStore((s) => s.openModal);

  const heatmapWeeks = isPlus ? 26 : 12;

  return (
    <AppShell
      title="My Space"
      maxMainWidth="wide"
      aside={
        <div className="rounded-[19px] border border-[var(--line)] bg-[var(--card)] p-4">
          <div className="text-[12px] font-bold uppercase tracking-wide text-[var(--muted)]">Current goal</div>
          <div className="mt-1 text-[17px] font-bold">{me.goal}</div>
          <button
            type="button"
            onClick={() => openModal('editGoal')}
            className="mt-3 h-9 rounded-full border border-[var(--line)] px-4 text-[13px] font-semibold hover:bg-[var(--surface)] cursor-pointer"
          >
            Edit goal
          </button>
        </div>
      }
    >
      <SpaceTabs />

      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <h2 className="text-[22px] font-bold">My habits</h2>
          <Link
            href="/plans"
            className="inline-flex items-center gap-1 rounded-full bg-[var(--reward)]/15 px-3 py-1 text-[12px] font-bold text-[var(--reward)]"
          >
            <Crown size={13} weight="fill" />
            {isPlus ? '26 weeks · Plus' : '12 weeks · See Plus'}
          </Link>
        </div>
        <button
          type="button"
          onClick={() => openModal('editHabit')}
          className="inline-flex h-10 items-center gap-1.5 rounded-full bg-[var(--brand)] px-5 text-[14px] font-semibold text-[var(--on-brand)] cursor-pointer"
        >
          <Plus size={16} weight="bold" /> Add habit
        </button>
      </div>

      {habits.length === 0 ? (
        <div className="rounded-[19px] border border-[var(--line)] bg-[var(--card)] p-10 text-center text-[14px] text-[var(--muted)]">
          No habits yet. Start with one small daily anchor.
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {habits.map((h) => (
            <div key={h.id} className="rounded-[19px] border border-[var(--line)] bg-[var(--card)] p-5">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => toggleHabit(h.id)}
                    aria-label={`Toggle ${h.title}`}
                    className={`flex h-7 w-7 items-center justify-center rounded-full border transition-colors cursor-pointer ${
                      h.doneToday ? 'border-[var(--brand)] bg-[var(--brand)] text-[var(--on-brand)]' : 'border-[var(--line)]'
                    }`}
                  >
                    {h.doneToday && <Check size={15} weight="bold" />}
                  </button>
                  <div>
                    <div className="font-bold text-[16px]">{h.title}</div>
                    <div className="flex items-center gap-1.5 text-[13px] text-[var(--muted)]">
                      <span>{h.daysLogged} days logged</span>
                      <span>·</span>
                      <span className="inline-flex items-center gap-1 text-[var(--link)] font-semibold">
                        <Fire size={14} weight="fill" /> {h.streak} day streak
                      </span>
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => openModal('editHabit', h.id)}
                  className="text-[13px] font-semibold text-[var(--muted)] hover:text-[var(--ink)] cursor-pointer"
                >
                  Edit
                </button>
              </div>
              <HabitHeatmap history={h.history} weeks={heatmapWeeks} />
            </div>
          ))}
        </div>
      )}
    </AppShell>
  );
}
