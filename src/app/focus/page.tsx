'use client';

import {
  ArrowCounterClockwise,
  CheckCircle,
  Pause,
  Play,
} from '@phosphor-icons/react';
import { AppShell } from '@/components/layout/AppShell';
import { FocusTabs } from '@/components/FocusTabs';
import { WeeklyFocusChart } from '@/components/charts/WeeklyFocusChart';
import { formatDuration } from '@/lib/utils';
import { useEkSparkStore } from '@/store/useEkSparkStore';

const PRESETS = [10, 25, 50];

export default function FocusPage() {
  const solo = useEkSparkStore((s) => s.soloTimer);
  const tasks = useEkSparkStore((s) => s.tasks);
  const history = useEkSparkStore((s) => s.focusHistory);
  const weeklyMinutes = useEkSparkStore((s) => s.weeklyMinutes);
  const setDuration = useEkSparkStore((s) => s.setSoloDuration);
  const setTaskLabel = useEkSparkStore((s) => s.setSoloTaskLabel);
  const start = useEkSparkStore((s) => s.startSoloTimer);
  const pause = useEkSparkStore((s) => s.pauseSoloTimer);
  const reset = useEkSparkStore((s) => s.resetSoloTimer);
  const finishDemo = useEkSparkStore((s) => s.finishSoloTimerDemo);
  const openModal = useEkSparkStore((s) => s.openModal);

  const totalSec = solo.plannedMinutes * 60;
  const progress = Math.min(1, Math.max(0, (totalSec - solo.remainingSeconds) / Math.max(1, totalSec)));
  const radius = 112;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - progress);

  return (
    <AppShell
      title="Focus"
      aside={
        <>
          <WeeklyFocusChart data={weeklyMinutes} title="Last 7 days" />
          <div className="rounded-[19px] border border-[var(--line)] bg-[var(--card)] p-4">
            <div className="mb-3 font-bold text-[15px]">Session history</div>
            {history.length === 0 ? (
              <p className="text-[13px] text-[var(--muted)]">Complete a session to see it logged here.</p>
            ) : (
              <div className="flex flex-col gap-2.5">
                {history.slice(0, 6).map((h) => (
                  <div key={h.id} className="flex items-center justify-between gap-2 text-[13px]">
                    <div className="min-w-0">
                      <div className="truncate font-semibold">{h.label}</div>
                      <div className="text-[12px] text-[var(--muted)]">{h.completedAt}</div>
                    </div>
                    <span className="shrink-0 rounded-full bg-[var(--tint)] px-2.5 py-0.5 font-bold text-[var(--link)] tabular-nums">
                      {h.minutes}m
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </>
      }
    >
      <FocusTabs />

      <div className="rounded-[21px] border border-[var(--line)] bg-[var(--card)] p-6 sm:p-8 flex flex-col items-center">
        {/* Duration Presets */}
        <div className="flex flex-wrap justify-center gap-2 mb-5">
          {PRESETS.map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setDuration(m)}
              className={`h-9 rounded-full px-4 text-[13px] font-semibold transition-colors cursor-pointer ${
                solo.plannedMinutes === m
                  ? 'bg-[var(--tint)] text-[var(--link)] ring-1 ring-[var(--link)]/40'
                  : 'bg-[var(--surface)] text-[var(--muted)] hover:text-[var(--ink)]'
              }`}
            >
              {m} min
            </button>
          ))}
          <button
            type="button"
            onClick={() => openModal('customFocus')}
            className="h-9 rounded-full bg-[var(--surface)] px-4 text-[13px] font-semibold text-[var(--muted)] hover:text-[var(--ink)] cursor-pointer"
          >
            Custom
          </button>
        </div>

        {/* Task selector */}
        <select
          value={solo.taskLabel}
          onChange={(e) => setTaskLabel(e.target.value)}
          aria-label="Task to focus on"
          className="mb-7 h-11 w-full max-w-[340px] rounded-full border border-[var(--line)] bg-[var(--surface)] px-4 text-center text-[14px] font-medium text-[var(--ink)]"
        >
          <option value="Sketch the onboarding flow">Sketch the onboarding flow</option>
          <option value="Practice UI design">Practice UI design</option>
          {tasks
            .filter((t) => !t.done && t.title !== 'Sketch the onboarding flow')
            .map((t) => (
              <option key={t.id} value={t.title}>{t.title}</option>
            ))}
        </select>

        {/* Circular Dial */}
        <div className="relative flex h-[260px] w-[260px] items-center justify-center">
          <svg className="h-full w-full -rotate-90" viewBox="0 0 260 260" aria-hidden="true">
            <circle cx="130" cy="130" r={radius} fill="none" stroke="var(--surface)" strokeWidth="14" />
            <circle
              cx="130"
              cy="130"
              r={radius}
              fill="none"
              stroke="var(--brand)"
              strokeWidth="14"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={dashOffset}
              className="transition-all duration-500"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <div className="tabular-nums text-[56px] sm:text-[64px] font-bold leading-none tracking-[-0.03em] text-[var(--ink)]">
              {formatDuration(solo.remainingSeconds)}
            </div>
            <div className="mt-2 text-[13px] font-medium text-[var(--muted)]">
              {solo.running ? 'Focusing…' : solo.hasStarted ? 'Paused' : `${solo.plannedMinutes} min session`}
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={solo.running ? pause : start}
            className="inline-flex h-12 items-center gap-2 rounded-full bg-[var(--brand)] px-7 text-[15px] font-semibold text-[var(--on-brand)] hover:bg-[var(--brand-hover)] cursor-pointer"
          >
            {solo.running ? <Pause size={18} weight="fill" /> : <Play size={18} weight="fill" />}
            <span>{solo.running ? 'Pause' : solo.hasStarted ? 'Resume' : 'Start focus'}</span>
          </button>

          <button
            type="button"
            onClick={reset}
            className="inline-flex h-12 items-center gap-2 rounded-full border border-[var(--line)] px-5 text-[14px] font-semibold text-[var(--ink)] hover:bg-[var(--surface)] cursor-pointer"
          >
            <ArrowCounterClockwise size={17} />
            <span>Reset</span>
          </button>

          <button
            type="button"
            onClick={finishDemo}
            className="inline-flex h-12 items-center gap-2 rounded-full border border-[var(--link)]/40 bg-[var(--tint)]/40 px-5 text-[14px] font-semibold text-[var(--link)] hover:bg-[var(--tint)] cursor-pointer"
          >
            <CheckCircle size={17} weight="fill" />
            <span>Finish now · Demo</span>
          </button>
        </div>
      </div>
    </AppShell>
  );
}
