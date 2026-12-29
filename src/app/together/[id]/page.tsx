'use client';

import {
  ArrowLeft,
  BookBookmark,
  Check,
  Lock,
  PaperPlaneRight,
} from '@phosphor-icons/react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { useState } from 'react';
import { AppShell } from '@/components/layout/AppShell';
import { Avatar } from '@/components/layout/Avatar';
import { formatRelativeTime } from '@/lib/utils';
import { useEkSparkStore } from '@/store/useEkSparkStore';

export default function TogetherDetailPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const plan = useEkSparkStore((s) => s.togetherPlans.find((p) => p.id === id));
  const people = useEkSparkStore((s) => s.people);
  const me = useEkSparkStore((s) => s.getMe());
  const toggleCheckIn = useEkSparkStore((s) => s.toggleTogetherCheckIn);
  const toggleItem = useEkSparkStore((s) => s.toggleTogetherItem);
  const updateBookmark = useEkSparkStore((s) => s.updateTogetherBookmark);
  const sendChat = useEkSparkStore((s) => s.sendTogetherChat);
  const openModal = useEkSparkStore((s) => s.openModal);
  const acceptInvite = useEkSparkStore((s) => s.acceptSampleInvite);
  const declineInvite = useEkSparkStore((s) => s.declineSampleInvite);

  const [chatText, setChatText] = useState('');
  const [bookmarkInput, setBookmarkInput] = useState(String(plan?.bookmarkPage ?? 38));

  // Sample invite view (#together/request)
  if (id === 'request') {
    return (
      <AppShell title="Invitation">
        <Link href="/together" className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[var(--link)] mb-4">
          <ArrowLeft size={16} weight="bold" /> Back to Together
        </Link>
        <div className="rounded-[21px] border border-[var(--line)] bg-[var(--card)] p-6">
          <div className="text-[12px] font-bold uppercase tracking-wide text-[var(--link)]">Bucket list · Sample invite</div>
          <h2 className="mt-1 text-[28px] font-bold">Weekend escapes</h2>
          <p className="mt-1 text-[14px] text-[var(--muted)]">Invited by Aditi Rao · 3 places to plan together</p>
          <div className="mt-5 flex flex-col gap-2">
            {['Jaipur', 'Agra', 'Rishikesh'].map((place) => (
              <div key={place} className="rounded-[12px] border border-[var(--line)] bg-[var(--surface)] px-4 py-3 font-semibold">
                {place}
              </div>
            ))}
          </div>
          <div className="mt-6 flex gap-3">
            <button
              type="button"
              onClick={() => {
                acceptInvite();
                router.push('/together/weekend-escapes');
              }}
              className="h-11 rounded-full bg-[var(--brand)] px-6 text-[14px] font-semibold text-[var(--on-brand)] cursor-pointer"
            >
              Accept
            </button>
            <button
              type="button"
              onClick={() => {
                declineInvite();
                router.push('/together');
              }}
              className="h-11 rounded-full border border-[var(--line)] px-6 text-[14px] font-semibold cursor-pointer"
            >
              Decline
            </button>
          </div>
        </div>
      </AppShell>
    );
  }

  if (!plan) {
    return (
      <AppShell title="Together">
        <Link href="/together" className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[var(--link)] mb-4">
          <ArrowLeft size={16} weight="bold" /> Back to Together
        </Link>
        <div className="rounded-[19px] border border-[var(--line)] bg-[var(--card)] p-8 text-center">
          <h2 className="text-[18px] font-bold">Plan not found</h2>
          <p className="mt-1 text-[14px] text-[var(--muted)]">Join it from Ongoing challenges or create a new plan.</p>
        </div>
      </AppShell>
    );
  }

  const myMember = plan.members.find((m) => m.personId === me.id);
  const doneToday = plan.members.filter((m) => m.doneToday).length;

  return (
    <AppShell
      title={plan.name}
      aside={
        <div className="rounded-[19px] border border-[var(--line)] bg-[var(--card)] p-4">
          <div className="mb-3 flex items-center justify-between">
            <span className="font-bold text-[15px]">Group progress</span>
            <span className="text-[12px] font-bold text-[var(--link)] tabular-nums">{doneToday}/{plan.members.length} today</span>
          </div>
          <div className="flex flex-col gap-2">
            {plan.members.map((m) => {
              const person = people.find((p) => p.id === m.personId);
              return (
                <button
                  key={m.personId}
                  type="button"
                  onClick={() => openModal('memberCalendar', { planId: plan.id, personId: m.personId })}
                  className="flex items-center justify-between gap-2 rounded-[12px] border border-[var(--line)]/60 bg-[var(--surface)]/45 p-2.5 text-left hover:border-[var(--link)]/50 cursor-pointer"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <Avatar index={person?.avatarIndex ?? 0} name={person?.name ?? m.personId} size={32} />
                    <div className="min-w-0">
                      <div className="truncate text-[13px] font-bold">{m.personId === me.id ? 'You' : person?.name ?? m.personId}</div>
                      <div className="text-[11px] text-[var(--muted)] tabular-nums">{m.completedDays}/{plan.totalDays} · {m.streak} streak</div>
                    </div>
                  </div>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
                      m.doneToday ? 'bg-[var(--tint)] text-[var(--link)]' : 'bg-[var(--surface)] text-[var(--muted)]'
                    }`}
                  >
                    {m.doneToday ? 'Done' : 'Pending'}
                  </span>
                </button>
              );
            })}
          </div>
          <p className="mt-3 text-[11px] text-[var(--muted)]">Tap any member to view their 30-day calendar.</p>
        </div>
      }
    >
      <Link href="/together" className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[var(--link)] mb-3">
        <ArrowLeft size={16} weight="bold" /> Back to Together
      </Link>

      {/* Header card */}
      <div className="rounded-[21px] border border-[var(--line)] bg-[var(--card)] p-5 mb-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="text-[12px] font-semibold text-[var(--link)]">
              {plan.type} · Day {plan.day} of {plan.totalDays}
            </div>
            <h2 className="mt-1 text-[24px] font-bold">{plan.name}</h2>
            <p className="mt-0.5 text-[14px] text-[var(--muted)]">{plan.description}</p>
          </div>
          <button
            type="button"
            onClick={() => toggleCheckIn(plan.id)}
            className={`inline-flex h-11 items-center gap-1.5 rounded-full px-5 text-[14px] font-semibold cursor-pointer ${
              myMember?.doneToday
                ? 'bg-[var(--tint)] text-[var(--link)] border border-[var(--link)]/40'
                : 'bg-[var(--brand)] text-[var(--on-brand)]'
            }`}
          >
            {myMember?.doneToday && <Check size={16} weight="bold" />}
            <span>{myMember?.doneToday ? 'Done today (undo)' : 'Check in today'}</span>
          </button>
        </div>

        {/* Reading Bookmark Tracker (The Little Prince) */}
        {plan.bookmarkPage !== undefined && (
          <div className="mt-4 flex flex-wrap items-center gap-3 rounded-[14px] border border-[var(--line)] bg-[var(--surface)]/60 p-3.5">
            <BookBookmark size={20} className="text-[var(--link)]" />
            <div className="flex-1 min-w-[160px]">
              <div className="text-[13px] font-bold">My bookmark</div>
              <div className="text-[12px] text-[var(--muted)] tabular-nums">
                Page {plan.bookmarkPage} / {plan.totalPages ?? 96} · Spoiler chat unlocks at page 60
              </div>
            </div>
            <div className="flex items-center gap-2">
              <input
                type="number"
                min={0}
                max={plan.totalPages ?? 96}
                value={bookmarkInput}
                onChange={(e) => setBookmarkInput(e.target.value)}
                className="h-9 w-20 rounded-[10px] border border-[var(--line)] bg-[var(--bg)] px-2.5 text-[13px] font-bold tabular-nums"
              />
              <button
                type="button"
                onClick={() => updateBookmark(plan.id, Number(bookmarkInput) || 0)}
                className="h-9 rounded-full bg-[var(--brand)] px-4 text-[13px] font-semibold text-[var(--on-brand)] cursor-pointer"
              >
                Update
              </button>
            </div>
          </div>
        )}

        {/* Daily Checklist items (e.g. 30-day reset has 6) */}
        {plan.items.length > 0 && (
          <div className="mt-4 pt-4 border-t border-[var(--line)]/60">
            <div className="mb-2.5 flex items-center justify-between text-[13px]">
              <span className="font-bold">Today’s checklist</span>
              <span className="text-[var(--muted)] tabular-nums">{plan.dailyCheckedItems.length} / {plan.items.length} today</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {plan.items.map((item) => {
                const checked = plan.dailyCheckedItems.includes(item);
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => toggleItem(plan.id, item)}
                    className={`flex items-center gap-2.5 rounded-[12px] border px-3.5 py-2.5 text-left text-[14px] cursor-pointer ${
                      checked
                        ? 'border-[var(--link)]/40 bg-[var(--tint)]/35 font-semibold'
                        : 'border-[var(--line)] bg-[var(--surface)]/40'
                    }`}
                  >
                    <span className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${checked ? 'bg-[var(--brand)] border-[var(--brand)] text-[var(--on-brand)]' : 'border-[var(--line)]'}`}>
                      {checked && <Check size={12} weight="bold" />}
                    </span>
                    <span>{item}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Group Chat (with spoiler protection for Reading Goal) */}
      <div className="rounded-[21px] border border-[var(--line)] bg-[var(--card)] p-5">
        <h3 className="font-bold text-[17px] mb-3">Group chat</h3>
        <div className="flex flex-col gap-3 mb-4">
          {plan.chat.length === 0 ? (
            <p className="text-[14px] text-[var(--muted)]">No messages yet. Send a quick cheer to get started.</p>
          ) : (
            plan.chat.map((msg) => {
              const author = people.find((p) => p.id === msg.authorId);
              const locked = msg.spoilerPage !== undefined && (plan.bookmarkPage ?? 0) < msg.spoilerPage;
              return (
                <div key={msg.id} className="flex gap-3">
                  <Avatar index={author?.avatarIndex ?? 0} name={author?.name ?? msg.authorId} size={34} />
                  <div className="min-w-0 flex-1 rounded-[14px] bg-[var(--surface)] p-3">
                    <div className="flex items-center gap-2 text-[12px]">
                      <span className="font-bold text-[var(--ink)]">{author?.name ?? msg.authorId}</span>
                      <span className="text-[var(--muted)]">{formatRelativeTime(msg.minutesAgo)}</span>
                    </div>
                    {locked ? (
                      <div className="mt-1 flex items-center gap-1.5 text-[13px] font-semibold text-[var(--reward)]">
                        <Lock size={14} weight="fill" />
                        <span>Unlock at page {msg.spoilerPage} (currently page {plan.bookmarkPage ?? 0})</span>
                      </div>
                    ) : (
                      <p className="mt-1 text-[14px] text-[var(--ink)]">{msg.text}</p>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Quick chips */}
        <div className="mb-3 flex flex-wrap gap-2">
          {['Cheer', 'Ask for help', 'Nudge'].map((chip) => (
            <button
              key={chip}
              type="button"
              onClick={() =>
                sendChat(
                  plan.id,
                  chip === 'Cheer'
                    ? 'Nice work showing up today! 🎉'
                    : chip === 'Ask for help'
                      ? 'Anyone free for a quick 10-min check-in?'
                      : 'Gentle nudge for today’s check-in!'
                )
              }
              className="h-8 rounded-full border border-[var(--line)] bg-[var(--surface)] px-3.5 text-[12px] font-semibold hover:border-[var(--link)]/50 cursor-pointer"
            >
              {chip}
            </button>
          ))}
        </div>

        <div className="flex gap-2">
          <input
            value={chatText}
            onChange={(e) => setChatText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && chatText.trim()) {
                sendChat(plan.id, chatText);
                setChatText('');
              }
            }}
            placeholder="Write to the group…"
            className="h-11 flex-1 rounded-full border border-[var(--line)] bg-[var(--surface)] px-4 text-[14px]"
          />
          <button
            type="button"
            disabled={!chatText.trim()}
            onClick={() => {
              sendChat(plan.id, chatText);
              setChatText('');
            }}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[var(--brand)] text-[var(--on-brand)] disabled:opacity-45 cursor-pointer"
          >
            <PaperPlaneRight size={18} weight="fill" />
          </button>
        </div>
      </div>
    </AppShell>
  );
}
