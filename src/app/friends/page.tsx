'use client';

import { MagnifyingGlass, UserPlus } from '@phosphor-icons/react';
import Link from 'next/link';
import { useState } from 'react';
import { AppShell } from '@/components/layout/AppShell';
import { Avatar } from '@/components/layout/Avatar';
import { useEkSparkStore } from '@/store/useEkSparkStore';

export default function FriendsPage() {
  const [tab, setTab] = useState<'friends' | 'discover' | 'sent'>('friends');
  const [search, setSearch] = useState('');
  const people = useEkSparkStore((s) => s.people);
  const addFriend = useEkSparkStore((s) => s.addFriend);
  const openModal = useEkSparkStore((s) => s.openModal);
  const registered = useEkSparkStore((s) => s.referralRegistered);
  const verified = useEkSparkStore((s) => s.referralVerified);

  const friends = people.filter((p) => p.isFriend);
  const discover = people.filter((p) => !p.isFriend && !p.isSelf);
  const sent = people.filter((p) => p.requestSent);

  const activeList = (tab === 'friends' ? friends : tab === 'discover' ? discover : sent).filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.handle.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <AppShell
      title="Friends"
      aside={
        <div className="rounded-[19px] border border-[var(--line)] bg-[var(--card)] p-4">
          <div className="font-bold text-[16px]">Invite friends</div>
          <p className="mt-1 text-[13px] text-[var(--muted)] tabular-nums">
            {registered} registered · {verified} verified
          </p>
          <button
            type="button"
            onClick={() => openModal('inviteFriends')}
            className="mt-3 inline-flex h-10 w-full items-center justify-center gap-1.5 rounded-full bg-[var(--brand)] text-[14px] font-semibold text-[var(--on-brand)] cursor-pointer"
          >
            <UserPlus size={16} weight="bold" /> Share invite link
          </button>
        </div>
      }
    >
      <div className="mb-4 inline-flex rounded-full border border-[var(--line)] bg-[var(--surface)] p-1">
        <button type="button" onClick={() => setTab('friends')} className={`h-8 rounded-full px-4 text-[13px] font-semibold cursor-pointer ${tab === 'friends' ? 'bg-[var(--bg)] text-[var(--ink)]' : 'text-[var(--muted)]'}`}>
          Friends ({friends.length})
        </button>
        <button type="button" onClick={() => setTab('discover')} className={`h-8 rounded-full px-4 text-[13px] font-semibold cursor-pointer ${tab === 'discover' ? 'bg-[var(--bg)] text-[var(--ink)]' : 'text-[var(--muted)]'}`}>
          Discover ({discover.length})
        </button>
        <button type="button" onClick={() => setTab('sent')} className={`h-8 rounded-full px-4 text-[13px] font-semibold cursor-pointer ${tab === 'sent' ? 'bg-[var(--bg)] text-[var(--ink)]' : 'text-[var(--muted)]'}`}>
          Sent
        </button>
      </div>

      <div className="relative mb-4">
        <MagnifyingGlass size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--muted)]" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by name"
          className="h-11 w-full rounded-full border border-[var(--line)] bg-[var(--surface)] pl-10 pr-4 text-[14px]"
        />
      </div>

      {activeList.length === 0 ? (
        <div className="rounded-[19px] border border-[var(--line)] bg-[var(--card)] p-10 text-center text-[14px] text-[var(--muted)]">
          No people here yet.
        </div>
      ) : (
        <div className="rounded-[19px] border border-[var(--line)] bg-[var(--card)] divide-y divide-[var(--line)]">
          {activeList.map((p) => (
            <div key={p.id} className="flex items-center justify-between gap-3 px-4 py-3.5">
              <Link href={`/profile/${p.id}`} className="flex items-center gap-3 min-w-0">
                <Avatar index={p.avatarIndex} name={p.name} size={42} />
                <div className="min-w-0">
                  <div className="truncate font-bold text-[15px]">{p.name}</div>
                  <div className="truncate text-[13px] text-[var(--muted)]">@{p.handle} · {p.goal}</div>
                </div>
              </Link>
              {p.isFriend ? (
                <Link
                  href={`/chat/${p.id}`}
                  className="h-9 inline-flex items-center rounded-full border border-[var(--line)] px-4 text-[13px] font-semibold hover:bg-[var(--surface)]"
                >
                  Message
                </Link>
              ) : (
                <button
                  type="button"
                  onClick={() => addFriend(p.id)}
                  className="h-9 rounded-full bg-[var(--brand)] px-4 text-[13px] font-semibold text-[var(--on-brand)] cursor-pointer"
                >
                  Add friend
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </AppShell>
  );
}
