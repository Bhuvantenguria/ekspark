'use client';

import { BookOpen, Crown, Plus, Trash } from '@phosphor-icons/react';
import { AppShell } from '@/components/layout/AppShell';
import { SpaceTabs } from '@/components/SpaceTabs';
import { useEkSparkStore } from '@/store/useEkSparkStore';

export default function JournalPage() {
  const entries = useEkSparkStore((s) => s.journalEntries);
  const templates = useEkSparkStore((s) => s.journalTemplates);
  const isPlus = useEkSparkStore((s) => s.isPlus);
  const deleteEntry = useEkSparkStore((s) => s.deleteJournalEntry);
  const openModal = useEkSparkStore((s) => s.openModal);

  return (
    <AppShell
      title="My Space"
      aside={
        <div className="rounded-[19px] border border-[var(--line)] bg-[var(--card)] p-4">
          <div className="mb-3 flex items-center justify-between gap-2">
            <span className="font-bold text-[15px]">Guided templates</span>
            <button
              type="button"
              onClick={() => openModal(isPlus ? 'newJournalTemplate' : 'plusUpsell')}
              className="inline-flex items-center gap-1 text-[12px] font-bold text-[var(--reward)] cursor-pointer"
            >
              <Crown size={13} weight="fill" /> Create
            </button>
          </div>
          <div className="flex flex-col gap-1.5 max-h-[520px] overflow-y-auto pr-1">
            {templates.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => openModal('newJournal', t.title)}
                className="rounded-[12px] border border-[var(--line)]/60 bg-[var(--surface)]/50 px-3 py-2.5 text-left hover:border-[var(--link)]/50 cursor-pointer"
              >
                <div className="text-[13px] font-bold flex items-center justify-between">
                  <span>{t.title}</span>
                  {t.custom && <span className="text-[10px] font-bold text-[var(--reward)]">Plus</span>}
                </div>
                <div className="text-[12px] text-[var(--muted)]">{t.description}</div>
              </button>
            ))}
          </div>
        </div>
      }
    >
      <SpaceTabs />

      <div className="mb-5 rounded-[21px] border border-[var(--line)] bg-[var(--card)] p-6">
        <div className="text-[12px] font-bold uppercase tracking-wider text-[var(--link)]">Private Journal</div>
        <h2 className="mt-1 text-[26px] font-bold tracking-[-0.02em]">A moment for you</h2>
        <p className="mt-1 text-[14px] text-[var(--muted)]">Entries stay strictly on this device and separate from AI Mentor.</p>
        <button
          type="button"
          onClick={() => openModal('newJournal', 'Evening reflection')}
          className="mt-4 inline-flex h-11 items-center gap-1.5 rounded-full bg-[var(--brand)] px-6 text-[14px] font-semibold text-[var(--on-brand)] cursor-pointer"
        >
          <Plus size={16} weight="bold" /> Write an entry
        </button>
      </div>

      {entries.length === 0 ? (
        <div className="rounded-[19px] border border-[var(--line)] bg-[var(--card)] p-10 text-center">
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[var(--surface)] text-[var(--muted)]">
            <BookOpen size={24} />
          </div>
          <h3 className="text-[17px] font-bold">No reflections yet</h3>
          <p className="mt-1 text-[14px] text-[var(--muted)]">Pick any guided template or start a blank entry.</p>
        </div>
      ) : (
        <div className="flex flex-col gap-3.5">
          {entries.map((e) => (
            <div key={e.id} className="rounded-[19px] border border-[var(--line)] bg-[var(--card)] p-5">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="font-bold text-[17px]">{e.title}</h3>
                  <div className="mt-0.5 flex items-center gap-2 text-[12px] text-[var(--muted)]">
                    <span>{e.date}</span>
                    <span>·</span>
                    <span className="rounded-full bg-[var(--tint)] px-2 py-0.5 font-semibold text-[var(--link)]">{e.mood}</span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => deleteEntry(e.id)}
                  className="text-[var(--muted)] hover:text-[var(--danger)] cursor-pointer"
                >
                  <Trash size={16} />
                </button>
              </div>
              <div className="mt-3 flex flex-col gap-2 text-[14px] text-[var(--ink)]/90">
                {e.answers.filter(Boolean).map((ans, idx) => (
                  <p key={idx}>{ans}</p>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </AppShell>
  );
}
