'use client';

import { Plus } from '@phosphor-icons/react';
import { useState } from 'react';
import { AppShell } from '@/components/layout/AppShell';
import { SpaceTabs } from '@/components/SpaceTabs';
import { useEkSparkStore } from '@/store/useEkSparkStore';

const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export default function CalendarPage() {
  const [view, setView] = useState<'Month' | 'Week' | 'Day'>('Month');
  const [selectedDay, setSelectedDay] = useState('2026-12-29');
  const tasks = useEkSparkStore((s) => s.tasks);
  const toggleTask = useEkSparkStore((s) => s.toggleTask);
  const openModal = useEkSparkStore((s) => s.openModal);

  // December 2026 starts on Tuesday (index 1 in Mon..Sun)
  const leadingEmpty = 1;
  const daysInDec = 31;
  const selectedItems = tasks.filter((t) => t.date === selectedDay);

  return (
    <AppShell
      title="My Space"
      maxMainWidth="wide"
      aside={
        <div className="rounded-[19px] border border-[var(--line)] bg-[var(--card)] p-4">
          <div className="flex items-center justify-between mb-3">
            <div>
              <div className="font-bold text-[15px]">{selectedDay}</div>
              <div className="text-[12px] text-[var(--muted)]">{selectedItems.length} scheduled</div>
            </div>
            <button
              type="button"
              onClick={() => openModal('addTask', selectedDay)}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[var(--brand)] text-[var(--on-brand)] cursor-pointer"
            >
              <Plus size={16} weight="bold" />
            </button>
          </div>
          {selectedItems.length === 0 ? (
            <p className="text-[13px] text-[var(--muted)]">Open day — nothing scheduled.</p>
          ) : (
            <div className="flex flex-col gap-2">
              {selectedItems.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => toggleTask(t.id)}
                  className="rounded-[12px] border border-[var(--line)] bg-[var(--surface)] p-3 text-left cursor-pointer"
                >
                  <div className={`text-[14px] font-semibold ${t.done ? 'line-through text-[var(--muted)]' : ''}`}>{t.title}</div>
                  <div className="mt-0.5 text-[12px] text-[var(--muted)]">
                    {t.time ?? 'All day'} · <span className={t.type === 'Event' ? 'text-[var(--studied-text)]' : 'text-[var(--link)]'}>{t.type}</span>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      }
    >
      <SpaceTabs />

      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <h2 className="text-[22px] font-bold">December 2026</h2>
          <button
            type="button"
            onClick={() => setSelectedDay('2026-12-29')}
            className="h-8 rounded-full border border-[var(--line)] px-3 text-[12px] font-semibold hover:bg-[var(--surface)] cursor-pointer"
          >
            Today
          </button>
        </div>

        <div className="inline-flex rounded-full border border-[var(--line)] bg-[var(--surface)] p-1">
          {(['Month', 'Week', 'Day'] as const).map((v) => (
            <button
              key={v}
              type="button"
              onClick={() => setView(v)}
              className={`h-8 rounded-full px-3.5 text-[13px] font-semibold cursor-pointer ${
                view === v ? 'bg-[var(--bg)] text-[var(--ink)]' : 'text-[var(--muted)]'
              }`}
            >
              {v}
            </button>
          ))}
        </div>
      </div>

      {view === 'Month' && (
        <div className="rounded-[19px] border border-[var(--line)] bg-[var(--card)] p-3 sm:p-4">
          <div className="grid grid-cols-7 gap-1 mb-2 text-center text-[12px] font-semibold text-[var(--muted)]">
            {WEEKDAYS.map((d) => <div key={d}>{d}</div>)}
          </div>
          <div className="grid grid-cols-7 gap-1.5">
            {Array.from({ length: leadingEmpty }, (_, i) => (
              <div key={`e-${i}`} className="h-[72px] rounded-[10px]" />
            ))}
            {Array.from({ length: daysInDec }, (_, i) => {
              const day = i + 1;
              const dateKey = `2026-12-${String(day).padStart(2, '0')}`;
              const dayItems = tasks.filter((t) => t.date === dateKey);
              const isSelected = dateKey === selectedDay;
              const isToday = day === 29;
              return (
                <button
                  key={dateKey}
                  type="button"
                  onClick={() => setSelectedDay(dateKey)}
                  className={`flex h-[74px] flex-col items-start rounded-[12px] border p-1.5 text-left transition-colors cursor-pointer ${
                    isSelected
                      ? 'border-[var(--link)] bg-[var(--tint)]/40'
                      : 'border-[var(--line)]/60 bg-[var(--surface)]/35 hover:border-[var(--link)]/40'
                  }`}
                >
                  <span
                    className={`inline-flex h-6 w-6 items-center justify-center rounded-full text-[12px] font-bold tabular-nums ${
                      isToday ? 'bg-[var(--brand)] text-[var(--on-brand)]' : 'text-[var(--ink)]'
                    }`}
                  >
                    {day}
                  </span>
                  <div className="mt-1 flex flex-wrap gap-1">
                    {dayItems.slice(0, 2).map((item) => (
                      <span
                        key={item.id}
                        className={`h-1.5 w-1.5 rounded-full ${
                          item.type === 'Event' ? 'bg-[#65baff]' : 'bg-[var(--brand)]'
                        }`}
                      />
                    ))}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {view === 'Week' && (
        <div className="grid grid-cols-1 sm:grid-cols-7 gap-2.5">
          {['2026-12-28', '2026-12-29', '2026-12-30', '2026-12-31', '2027-01-01', '2027-01-02', '2027-01-03'].map((d, i) => {
            const items = tasks.filter((t) => t.date === d);
            return (
              <div key={d} className={`rounded-[15px] border p-3 ${d === '2026-12-29' ? 'border-[var(--link)] bg-[var(--tint)]/25' : 'border-[var(--line)] bg-[var(--card)]'}`}>
                <div className="text-[12px] font-bold text-[var(--muted)]">{WEEKDAYS[i]}</div>
                <div className="text-[16px] font-bold tabular-nums mb-2">{d.slice(-2)}</div>
                <div className="flex flex-col gap-1.5">
                  {items.map((it) => (
                    <div key={it.id} className={`rounded-[8px] px-2 py-1 text-[11px] font-semibold ${it.type === 'Event' ? 'bg-[var(--studied-bg)] text-[var(--studied-text)]' : 'bg-[var(--tint)] text-[var(--link)]'}`}>
                      {it.title}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {view === 'Day' && (
        <div className="rounded-[19px] border border-[var(--line)] bg-[var(--card)] p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-[18px] font-bold">{selectedDay}</h3>
            <button type="button" onClick={() => openModal('addTask', selectedDay)} className="h-9 rounded-full bg-[var(--brand)] px-4 text-[13px] font-semibold text-[var(--on-brand)] cursor-pointer">
              + Add item
            </button>
          </div>
          {selectedItems.length === 0 ? (
            <p className="text-[14px] text-[var(--muted)]">No tasks or events scheduled on {selectedDay}.</p>
          ) : (
            <div className="flex flex-col gap-2.5">
              {selectedItems.map((it) => (
                <div key={it.id} className="rounded-[14px] border border-[var(--line)] bg-[var(--surface)] p-4 flex items-center justify-between">
                  <div>
                    <div className="font-bold">{it.title}</div>
                    <div className="text-[13px] text-[var(--muted)]">{it.time ?? 'All day'} · {it.type}</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </AppShell>
  );
}
