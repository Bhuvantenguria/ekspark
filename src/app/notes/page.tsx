'use client';

import { MagnifyingGlass, NotePencil, Plus, Trash } from '@phosphor-icons/react';
import { useState } from 'react';
import { AppShell } from '@/components/layout/AppShell';
import { SpaceTabs } from '@/components/SpaceTabs';
import { useEkSparkStore } from '@/store/useEkSparkStore';

export default function NotesPage() {
  const [query, setQuery] = useState('');
  const notes = useEkSparkStore((s) => s.notes);
  const deleteNote = useEkSparkStore((s) => s.deleteNote);
  const openModal = useEkSparkStore((s) => s.openModal);

  const filtered = notes.filter(
    (n) =>
      n.title.toLowerCase().includes(query.toLowerCase()) ||
      n.body.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <AppShell title="My Space">
      <SpaceTabs />

      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="relative flex-1 min-w-[200px]">
          <MagnifyingGlass size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--muted)]" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search entries"
            className="h-11 w-full rounded-full border border-[var(--line)] bg-[var(--surface)] pl-10 pr-4 text-[14px]"
          />
        </div>
        <button
          type="button"
          onClick={() => openModal('newNote')}
          className="inline-flex h-11 items-center gap-1.5 rounded-full bg-[var(--brand)] px-5 text-[14px] font-semibold text-[var(--on-brand)] cursor-pointer"
        >
          <Plus size={16} weight="bold" /> New note
        </button>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-[19px] border border-[var(--line)] bg-[var(--card)] p-12 text-center">
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[var(--surface)] text-[var(--muted)]">
            <NotePencil size={24} />
          </div>
          <h2 className="text-[18px] font-bold">A blank page</h2>
          <p className="mt-1 text-[14px] text-[var(--muted)]">Private notes stay on this device and out of Mentor context.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {filtered.map((n) => (
            <div key={n.id} className="rounded-[19px] border border-[var(--line)] bg-[var(--card)] p-5">
              <div className="flex items-start justify-between gap-2">
                <h3 className="font-bold text-[16px]">{n.title}</h3>
                <button
                  type="button"
                  onClick={() => deleteNote(n.id)}
                  className="text-[var(--muted)] hover:text-[var(--danger)] cursor-pointer"
                >
                  <Trash size={16} />
                </button>
              </div>
              <div className="mt-0.5 text-[12px] text-[var(--muted)]">{n.date}</div>
              <p className="mt-2.5 text-[14px] text-[var(--ink)]/90 whitespace-pre-wrap">{n.body}</p>
            </div>
          ))}
        </div>
      )}
    </AppShell>
  );
}
