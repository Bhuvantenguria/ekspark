'use client';

import {
  ArrowCounterClockwise,
  Crown,
  ListBullets,
  PaperPlaneRight,
  Plus,
  Sparkle,
  Timer,
} from '@phosphor-icons/react';
import Link from 'next/link';
import { useState } from 'react';
import { AppShell } from '@/components/layout/AppShell';
import { useEkSparkStore } from '@/store/useEkSparkStore';

const PROMPTS = [
  { label: 'Plan my day', plus: false },
  { label: 'Break down my goal', plus: true },
  { label: 'Review my week', plus: true },
];

export default function MentorPage() {
  const me = useEkSparkStore((s) => s.getMe());
  const isPlus = useEkSparkStore((s) => s.isPlus);
  const messages = useEkSparkStore((s) => s.mentorMessages);
  const sendMentorPrompt = useEkSparkStore((s) => s.sendMentorPrompt);
  const resetMentorChat = useEkSparkStore((s) => s.resetMentorChat);
  const openModal = useEkSparkStore((s) => s.openModal);

  const [input, setInput] = useState('');

  const handleSend = (text = input) => {
    if (!text.trim()) return;
    sendMentorPrompt(text);
    setInput('');
  };

  return (
    <AppShell
      title="Mentor"
      aside={
        <>
          <div className="rounded-[19px] border border-[var(--line)] bg-[var(--card)] p-4">
            <div className="text-[12px] font-semibold uppercase tracking-wide text-[var(--muted)]">Your goal</div>
            <div className="mt-1.5 text-[16px] font-bold">{me.goal}</div>
            <Link href="/workspace" className="mt-3 inline-flex text-[13px] font-semibold text-[var(--link)] hover:underline">
              Open My Space
            </Link>
          </div>

          <div className="rounded-[19px] border border-[var(--reward)]/35 bg-[var(--reward)]/10 p-4">
            <div className="flex items-center gap-2 font-bold text-[var(--reward)]">
              <Crown size={18} weight="fill" />
              <span>{isPlus ? 'EkSpark Plus Active' : 'EkSpark Plus'}</span>
            </div>
            <p className="mt-1.5 text-[13px] text-[var(--ink)]/90">
              {isPlus
                ? 'Goal breakdowns, weekly reviews, custom journal templates, and 26-week heatmaps are unlocked.'
                : 'Preview Plus plans · ₹99/month (demo) for goal breakdowns and weekly reviews.'}
            </p>
            <Link
              href="/plans"
              className="mt-3 inline-flex h-9 items-center rounded-full bg-[var(--brand)] px-4 text-[13px] font-semibold text-[var(--on-brand)]"
            >
              {isPlus ? 'Manage Plus' : 'Preview plans'}
            </Link>
          </div>
        </>
      }
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 rounded-[16px] border border-[var(--line)] bg-[var(--card)] px-4 py-3">
        <div className="flex items-center gap-2">
          <Sparkle size={20} weight="fill" className="text-[var(--link)]" />
          <span className="font-bold text-[15px]">AI Mentor</span>
          <span className="rounded-full bg-[var(--surface)] px-2 py-0.5 text-[11px] font-semibold text-[var(--muted)]">
            Scripted preview
          </span>
        </div>
        <div className="flex items-center gap-2">
          <Link
            href="/plans"
            className={`inline-flex h-7 items-center gap-1 rounded-full px-3 text-[12px] font-bold ${
              isPlus
                ? 'bg-[var(--reward)]/20 text-[var(--reward)]'
                : 'bg-[var(--surface)] text-[var(--reward)] border border-[var(--reward)]/35'
            }`}
          >
            <Crown size={13} weight="fill" />
            {isPlus ? 'Plus' : 'Get Plus'}
          </Link>
          <button
            type="button"
            onClick={resetMentorChat}
            aria-label="Reset thread"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[var(--muted)] hover:bg-[var(--surface)] cursor-pointer"
          >
            <ArrowCounterClockwise size={16} />
          </button>
        </div>
      </div>

      {/* Prompt Pills */}
      <div className="mb-4 flex flex-wrap gap-2">
        {PROMPTS.map((p) => (
          <button
            key={p.label}
            type="button"
            onClick={() => handleSend(p.label)}
            className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--surface)] px-3.5 text-[13px] font-semibold text-[var(--ink)] hover:border-[var(--link)]/60 cursor-pointer"
          >
            <span>{p.label}</span>
            {p.plus && <span className="text-[11px] font-bold text-[var(--reward)]">· Plus</span>}
          </button>
        ))}
      </div>

      {/* Chat Thread */}
      <div className="flex flex-col gap-3 rounded-[19px] border border-[var(--line)] bg-[var(--card)] p-4 min-h-[340px]">
        {messages.map((m) => (
          <div
            key={m.id}
            className={`max-w-[88%] rounded-[16px] px-4 py-3 text-[15px] leading-[22px] whitespace-pre-line ${
              m.role === 'user'
                ? 'ml-auto bg-[var(--brand)] text-[var(--on-brand)] font-medium'
                : 'bg-[var(--surface)] text-[var(--ink)]'
            }`}
          >
            {m.text.replace(/\*\*(.*?)\*\*/g, '$1')}
          </div>
        ))}
      </div>

      {/* Quick toolbar + Composer */}
      <div className="mt-3 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => openModal('mentorPrompts')}
          className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[var(--line)] px-3.5 text-[13px] font-semibold text-[var(--muted)] hover:text-[var(--ink)] cursor-pointer"
        >
          <ListBullets size={16} /> Prompts
        </button>
        <button
          type="button"
          onClick={() => openModal('addTask', '2026-12-29')}
          className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[var(--line)] px-3.5 text-[13px] font-semibold text-[var(--muted)] hover:text-[var(--ink)] cursor-pointer"
        >
          <Plus size={16} /> Add task
        </button>
        <Link
          href="/focus"
          className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[var(--line)] px-3.5 text-[13px] font-semibold text-[var(--muted)] hover:text-[var(--ink)]"
        >
          <Timer size={16} /> Focus
        </Link>
      </div>

      <div className="mt-3 flex items-center gap-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') handleSend();
          }}
          placeholder="Ask Mentor…"
          className="h-12 flex-1 rounded-full border border-[var(--line)] bg-[var(--surface)] px-5 text-[15px] text-[var(--ink)] focus:border-[var(--link)] focus:outline-none"
        />
        <button
          type="button"
          onClick={() => handleSend()}
          disabled={!input.trim()}
          aria-label="Send message"
          className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[var(--brand)] text-[var(--on-brand)] disabled:opacity-45 cursor-pointer"
        >
          <PaperPlaneRight size={20} weight="fill" />
        </button>
      </div>
      <p className="mt-2 text-[12px] text-[var(--muted)]">
        Sample replies use your goal and progress. Notes and journal entries stay separate.
      </p>
    </AppShell>
  );
}
