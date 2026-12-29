'use client';

import {
  ArrowRight,
  Check,
  Fire,
  PencilSimple,
  Plus,
} from '@phosphor-icons/react';
import Link from 'next/link';
import { useState } from 'react';
import { AppShell } from '@/components/layout/AppShell';
import { TodayRightAside } from '@/components/RightAside';
import { parseQuickTask } from '@/lib/nlp';
import { useEkSparkStore } from '@/store/useEkSparkStore';

export default function TodayPage() {
  const me = useEkSparkStore((s) => s.getMe());
  const tasks = useEkSparkStore((s) => s.tasks);
  const habits = useEkSparkStore((s) => s.habits);
  const addTask = useEkSparkStore((s) => s.addTask);
  const toggleTask = useEkSparkStore((s) => s.toggleTask);
  const toggleHabitToday = useEkSparkStore((s) => s.toggleHabitToday);
  const openModal = useEkSparkStore((s) => s.openModal);

  const [quickInput, setQuickInput] = useState('');
  const parsed = quickInput.trim() ? parseQuickTask(quickInput) : null;

  const todayTasks = tasks.filter((t) => t.date === '2026-12-29');
  const habitsDone = habits.filter((h) => h.doneToday).length;

  const handleQuickAdd = () => {
    if (!parsed) return;
    addTask({ title: parsed.title, type: 'Task', date: parsed.date, time: parsed.time });
    setQuickInput('');
  };

  return (
    <AppShell title="Today" aside={<TodayRightAside />}>
      {/* Mountain Hero Banner */}
      <div className="relative overflow-hidden rounded-[21px] border border-[var(--line)] bg-[#0b2722] p-6 sm:p-7 text-white mb-6">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-75"
          style={{ backgroundImage: 'url(/images/hero-mountain.jpg)' }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#071f1b]/90 via-[#071f1b]/55 to-transparent" />
        <div className="relative z-10 max-w-[440px]">
          <div className="text-[13px] font-semibold text-[#96f7d6]">Tuesday, Dec 29</div>
          <h2 className="mt-1 text-[32px] sm:text-[38px] font-bold leading-[1.08] tracking-[-0.03em]">
            Hi, {me.name.split(' ')[0]}.
          </h2>
          <p className="mt-2 text-[15px] text-white/85">{me.goal}</p>
          <div className="mt-5 flex flex-wrap items-center gap-2.5">
            <Link
              href="/focus"
              className="inline-flex h-11 items-center rounded-full bg-[var(--brand)] px-6 text-[14px] font-semibold text-[var(--on-brand)] hover:bg-[var(--brand-hover)]"
            >
              Start focus
            </Link>
            <button
              type="button"
              onClick={() => openModal('editGoal')}
              className="inline-flex h-11 items-center rounded-full border border-white/25 bg-black/25 px-5 text-[14px] font-semibold text-white backdrop-blur-xs hover:bg-black/40 cursor-pointer"
            >
              Edit goal
            </button>
          </div>
        </div>
      </div>

      {/* Today's plan */}
      <section className="rounded-[19px] border border-[var(--line)] bg-[var(--card)] p-5 mb-5">
        <div className="flex items-center justify-between mb-3.5">
          <h3 className="text-[18px] font-bold">Today’s plan</h3>
          <Link href="/tasks" className="inline-flex items-center gap-1 text-[13px] font-semibold text-[var(--link)] hover:underline">
            <span>See all tasks</span>
            <ArrowRight size={14} weight="bold" />
          </Link>
        </div>

        <div className="mb-4">
          <div className="flex items-center gap-2">
            <input
              value={quickInput}
              onChange={(e) => setQuickInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleQuickAdd();
              }}
              placeholder="Add a task · e.g. Call Alex tomorrow 8pm"
              className="h-12 flex-1 rounded-[12px] border border-[var(--line)] bg-[var(--surface)] px-4 text-[14px] text-[var(--ink)] placeholder:text-[var(--muted)] focus:border-[var(--link)] focus:outline-none"
            />
            <button
              type="button"
              onClick={handleQuickAdd}
              disabled={!quickInput.trim()}
              aria-label="Add quick task"
              className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-[12px] bg-[var(--brand)] text-[var(--on-brand)] disabled:opacity-45 cursor-pointer"
            >
              <Plus size={20} weight="bold" />
            </button>
          </div>
          {parsed && (
            <div className="mt-1.5 text-[12px] text-[var(--link)]">
              Parsed: <strong>{parsed.title}</strong> · {parsed.displayHint}
            </div>
          )}
        </div>

        {todayTasks.length === 0 ? (
          <p className="py-4 text-[14px] text-[var(--muted)]">No tasks scheduled for today yet. Try adding one above.</p>
        ) : (
          <div className="flex flex-col divide-y divide-[var(--line)]/60">
            {todayTasks.map((t) => (
              <div key={t.id} className="flex items-center justify-between gap-3 py-3">
                <button
                  type="button"
                  onClick={() => toggleTask(t.id)}
                  className="flex min-w-0 flex-1 items-center gap-3 text-left cursor-pointer group"
                >
                  <span
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition-colors ${
                      t.done
                        ? 'border-[var(--brand)] bg-[var(--brand)] text-[var(--on-brand)]'
                        : 'border-[var(--line)] group-hover:border-[var(--link)]'
                    }`}
                  >
                    {t.done && <Check size={14} weight="bold" />}
                  </span>
                  <div className="min-w-0">
                    <div className={`truncate text-[15px] font-medium ${t.done ? 'line-through text-[var(--muted)]' : 'text-[var(--ink)]'}`}>
                      {t.title}
                    </div>
                    <div className="text-[12px] text-[var(--muted)]">
                      {t.time ? `${t.time} · ` : ''}
                      <span className={t.type === 'Event' ? 'text-[var(--studied-text)]' : 'text-[var(--link)]'}>
                        {t.type}
                      </span>
                    </div>
                  </div>
                </button>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Daily Habits */}
      <section className="rounded-[19px] border border-[var(--line)] bg-[var(--card)] p-5">
        <div className="flex items-center justify-between mb-3.5">
          <div className="flex items-center gap-2.5">
            <h3 className="text-[18px] font-bold">Habits</h3>
            <span className="rounded-full bg-[var(--tint)] px-2.5 py-0.5 text-[12px] font-bold text-[var(--link)] tabular-nums">
              {habitsDone}/{habits.length}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => openModal('editHabit')}
              className="text-[13px] font-semibold text-[var(--link)] hover:underline cursor-pointer"
            >
              + Add habit
            </button>
          </div>
        </div>

        {habits.length === 0 ? (
          <p className="py-4 text-[14px] text-[var(--muted)]">No daily habits yet. Add one small habit to start.</p>
        ) : (
          <div className="flex flex-col gap-2.5">
            {habits.map((h) => (
              <div
                key={h.id}
                className="flex items-center justify-between gap-3 rounded-[14px] border border-[var(--line)] bg-[var(--surface)]/50 px-4 py-3"
              >
                <button
                  type="button"
                  onClick={() => toggleHabitToday(h.id)}
                  className="flex min-w-0 flex-1 items-center gap-3 text-left cursor-pointer"
                >
                  <span
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition-colors ${
                      h.doneToday
                        ? 'border-[var(--brand)] bg-[var(--brand)] text-[var(--on-brand)]'
                        : 'border-[var(--line)]'
                    }`}
                  >
                    {h.doneToday && <Check size={14} weight="bold" />}
                  </span>
                  <div className="min-w-0">
                    <div className="truncate text-[15px] font-semibold">{h.title}</div>
                    <div className="flex items-center gap-1 text-[12px] text-[var(--muted)]">
                      <Fire size={13} weight="fill" className={h.doneToday ? 'text-[var(--reward)]' : 'text-[var(--muted)]'} />
                      <span>{h.streak} day streak</span>
                    </div>
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => openModal('editHabit', h.id)}
                  aria-label={`Edit ${h.title}`}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[var(--muted)] hover:bg-[var(--bg)] hover:text-[var(--ink)] cursor-pointer"
                >
                  <PencilSimple size={16} />
                </button>
              </div>
            ))}
          </div>
        )}
      </section>
    </AppShell>
  );
}
