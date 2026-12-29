'use client';

import {
  Check,
  PencilSimple,
  Users,
} from '@phosphor-icons/react';
import Link from 'next/link';
import { useState } from 'react';
import { AppShell } from '@/components/layout/AppShell';
import { Avatar } from '@/components/layout/Avatar';
import { SparkCard } from '@/components/SparkCard';
import { WeeklyFocusChart } from '@/components/charts/WeeklyFocusChart';
import { useEkSparkStore } from '@/store/useEkSparkStore';

export function ProfileView({ personId }: { personId?: string }) {
  const [tab, setTab] = useState<'sparks' | 'progress' | 'about'>('sparks');
  const people = useEkSparkStore((s) => s.people);
  const sparks = useEkSparkStore((s) => s.sparks);
  const notes = useEkSparkStore((s) => s.notes);
  const weeklyMinutes = useEkSparkStore((s) => s.weeklyMinutes);
  const focusHistory = useEkSparkStore((s) => s.focusHistory);
  const addFriend = useEkSparkStore((s) => s.addFriend);
  const openModal = useEkSparkStore((s) => s.openModal);

  const me = people.find((p) => p.isSelf) ?? people[0];
  const person = personId ? people.find((p) => p.id === personId) : me;
  if (!person) {
    return (
      <AppShell title="Profile">
        <div className="rounded-[19px] border border-[var(--line)] bg-[var(--card)] p-8 text-center">Member not found.</div>
      </AppShell>
    );
  }

  const isSelf = person.isSelf;
  const userSparks = sparks.filter((s) => s.authorId === person.id);
  const friendsCount = people.filter((p) => p.isFriend).length;

  return (
    <AppShell title="Profile">
      {/* Cover + Avatar */}
      <div className="overflow-hidden rounded-[21px] border border-[var(--line)] bg-[var(--card)] mb-5">
        <div
          className="h-32 sm:h-40 bg-cover bg-center relative"
          style={{ backgroundImage: 'url(/images/hero-mountain.jpg)' }}
        />
        <div className="px-5 pb-5">
          <div className="-mt-11 mb-3 flex flex-wrap items-end justify-between gap-3">
            <Avatar index={person.avatarIndex} name={person.name} size={84} className="ring-4 ring-[var(--card)]" />
            {isSelf ? (
              <button
                type="button"
                onClick={() => openModal('editProfile')}
                className="inline-flex h-10 items-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--surface)] px-4 text-[13px] font-semibold hover:border-[var(--link)]/50 cursor-pointer"
              >
                <PencilSimple size={15} /> Edit profile
              </button>
            ) : (
              <div className="flex gap-2">
                <Link
                  href={`/chat/${person.id}`}
                  className="inline-flex h-10 items-center rounded-full bg-[var(--brand)] px-5 text-[13px] font-semibold text-[var(--on-brand)]"
                >
                  Message
                </Link>
                {person.isFriend ? (
                  <span className="inline-flex h-10 items-center gap-1 rounded-full bg-[var(--tint)] px-4 text-[13px] font-semibold text-[var(--link)]">
                    <Check size={14} weight="bold" /> Friends
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={() => addFriend(person.id)}
                    className="h-10 rounded-full border border-[var(--line)] px-4 text-[13px] font-semibold cursor-pointer"
                  >
                    Add friend
                  </button>
                )}
              </div>
            )}
          </div>

          <h2 className="text-[24px] font-bold">{person.name}</h2>
          <div className="text-[14px] text-[var(--muted)]">@{person.handle}</div>
          <p className="mt-2 text-[15px] text-[var(--ink)]/90">{person.bio}</p>

          <div className="mt-4 flex flex-wrap gap-4 text-[13px] font-medium text-[var(--muted)]">
            <span className="inline-flex items-center gap-1.5">
              <Users size={15} /> <strong className="text-[var(--ink)]">{isSelf ? friendsCount : 5}</strong> Friends
            </span>
            <span><strong className="text-[var(--ink)]">{userSparks.length}</strong> Sparks</span>
            {isSelf && <span><strong className="text-[var(--ink)]">{notes.length}</strong> Private notes</span>}
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="mb-4 inline-flex rounded-full border border-[var(--line)] bg-[var(--surface)] p-1">
        {(['sparks', 'progress', 'about'] as const).map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTab(t)}
            className={`h-8 rounded-full px-4 text-[13px] font-semibold capitalize cursor-pointer ${
              tab === t ? 'bg-[var(--bg)] text-[var(--ink)]' : 'text-[var(--muted)]'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {tab === 'sparks' && (
        <div className="rounded-[19px] border border-[var(--line)] bg-[var(--card)] px-4">
          {userSparks.length === 0 ? (
            <p className="py-10 text-center text-[14px] text-[var(--muted)]">No Sparks posted yet.</p>
          ) : (
            userSparks.map((s) => <SparkCard key={s.id} post={s} />)
          )}
        </div>
      )}

      {tab === 'progress' && (
        <div className="flex flex-col gap-4">
          <WeeklyFocusChart data={weeklyMinutes} title="Last 7 days" />
          <div className="rounded-[19px] border border-[var(--line)] bg-[var(--card)] p-4">
            <div className="mb-3 font-bold text-[15px]">Session history</div>
            {focusHistory.length === 0 ? (
              <p className="text-[13px] text-[var(--muted)]">No focus sessions recorded yet.</p>
            ) : (
              <div className="flex flex-col gap-2">
                {focusHistory.map((h) => (
                  <div key={h.id} className="flex items-center justify-between text-[13px]">
                    <span>{h.label} · <span className="text-[var(--muted)]">{h.completedAt}</span></span>
                    <span className="font-bold text-[var(--link)] tabular-nums">{h.minutes}m</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {tab === 'about' && (
        <div className="rounded-[19px] border border-[var(--line)] bg-[var(--card)] p-5">
          <div className="text-[12px] font-bold uppercase tracking-wide text-[var(--link)]">Working towards</div>
          <div className="mt-1 text-[18px] font-bold">{person.goal}</div>
        </div>
      )}
    </AppShell>
  );
}
