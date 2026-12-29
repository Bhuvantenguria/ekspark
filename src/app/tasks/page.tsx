'use client';

import { Check, Plus, Trash } from '@phosphor-icons/react';
import { useState } from 'react';
import { AppShell } from '@/components/layout/AppShell';
import { SpaceTabs } from '@/components/SpaceTabs';
import { useEkSparkStore } from '@/store/useEkSparkStore';

export default function TasksPage() {
  const [tab, setTab] = useState<'open' | 'done'>('open');
  const tasks = useEkSparkStore((s) => s.tasks);
  const toggleTask = useEkSparkStore((s) => s.toggleTask);
  const deleteTask = useEkSparkStore((s) => s.deleteTask);
  const openModal = useEkSparkStore((s) => s.openModal);

  const visible = tasks.filter((t) => (tab === 'open' ? !t.done : t.done));

  return (
    <AppShell title="My Space">
      <SpaceTabs />

      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-full border border-[var(--line)] bg-[var(--surface)] p-1">
          <button
            type="button"
            onClick={() => setTab('open')}
            className={`h-8 rounded-full px-4 text-[13px] font-semibold cursor-pointer ${
              tab === 'open' ? 'bg-[var(--bg)] text-[var(--ink)]' : 'text-[var(--muted)]'
            }`}
          >
            Open ({tasks.filter((t) => !t.done).length})
          </button>
          <button
            type="button"
            onClick={() => setTab('done')}
            className={`h-8 rounded-full px-4 text-[13px] font-semibold cursor-pointer ${
              tab === 'done' ? 'bg-[var(--bg)] text-[var(--ink)]' : 'text-[var(--muted)]'
            }`}
          >
            Completed ({tasks.filter((t) => t.done).length})
          </button>
        </div>

        <button
          type="button"
          onClick={() => openModal('addTask', '2026-12-29')}
          className="inline-flex h-10 items-center gap-1.5 rounded-full bg-[var(--brand)] px-5 text-[14px] font-semibold text-[var(--on-brand)] cursor-pointer"
        >
          <Plus size={16} weight="bold" /> Add task
        </button>
      </div>

      {visible.length === 0 ? (
        <div className="rounded-[19px] border border-[var(--line)] bg-[var(--card)] p-10 text-center text-[14px] text-[var(--muted)]">
          {tab === 'open' ? 'All caught up! Add a new task whenever you’re ready.' : 'No completed tasks yet.'}
        </div>
      ) : (
        <div className="rounded-[19px] border border-[var(--line)] bg-[var(--card)] divide-y divide-[var(--line)]">
          {visible.map((t) => (
            <div key={t.id} className="flex items-center justify-between gap-3 px-4 py-3.5">
              <button
                type="button"
                onClick={() => toggleTask(t.id)}
                className="flex min-w-0 flex-1 items-center gap-3 text-left cursor-pointer"
              >
                <span
                  className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border ${
                    t.done ? 'border-[var(--brand)] bg-[var(--brand)] text-[var(--on-brand)]' : 'border-[var(--line)]'
                  }`}
                >
                  {t.done && <Check size={14} weight="bold" />}
                </span>
                <div className="min-w-0">
                  <div className={`truncate text-[15px] font-semibold ${t.done ? 'line-through text-[var(--muted)]' : ''}`}>{t.title}</div>
                  <div className="text-[12px] text-[var(--muted)]">
                    {t.date} {t.time ? `· ${t.time}` : ''} · {t.type}
                  </div>
                </div>
              </button>
              <button
                type="button"
                onClick={() => deleteTask(t.id)}
                aria-label="Delete task"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[var(--muted)] hover:bg-[var(--surface)] hover:text-[var(--danger)] cursor-pointer"
              >
                <Trash size={16} />
              </button>
            </div>
          ))}
        </div>
      )}
    </AppShell>
  );
}
