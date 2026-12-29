'use client';

import { PaperPlaneRight } from '@phosphor-icons/react';
import Link from 'next/link';
import { useState } from 'react';
import { AppShell } from '@/components/layout/AppShell';
import { Avatar } from '@/components/layout/Avatar';
import { formatRelativeTime } from '@/lib/utils';
import { useEkSparkStore } from '@/store/useEkSparkStore';

export function ChatView({ peerId }: { peerId?: string }) {
  const people = useEkSparkStore((s) => s.people);
  const me = useEkSparkStore((s) => s.getMe());
  const threads = useEkSparkStore((s) => s.chatThreads);
  const sendDM = useEkSparkStore((s) => s.sendDirectMessage);
  const [draft, setDraft] = useState('');

  const friends = people.filter((p) => p.isFriend);
  const activePeer = friends.find((f) => f.id === peerId) ?? friends[0];
  const messages = activePeer ? threads[activePeer.id] ?? [] : [];

  return (
    <AppShell
      title="Messages"
      aside={
        <div className="rounded-[19px] border border-[var(--line)] bg-[var(--card)] p-4">
          <div className="mb-3 flex items-center justify-between">
            <span className="font-bold text-[15px]">Conversations</span>
            <Link href="/friends" className="text-[12px] font-semibold text-[var(--link)]">Find friends</Link>
          </div>
          {friends.length === 0 ? (
            <p className="text-[13px] text-[var(--muted)]">Add friends to start messaging.</p>
          ) : (
            <div className="flex flex-col gap-1.5">
              {friends.map((f) => (
                <Link
                  key={f.id}
                  href={`/chat/${f.id}`}
                  className={`flex items-center gap-2.5 rounded-[12px] px-3 py-2.5 transition-colors ${
                    activePeer?.id === f.id ? 'bg-[var(--tint)] text-[var(--link)]' : 'hover:bg-[var(--surface)]'
                  }`}
                >
                  <Avatar index={f.avatarIndex} name={f.name} size={34} />
                  <div className="min-w-0">
                    <div className="truncate text-[14px] font-bold text-[var(--ink)]">{f.name}</div>
                    <div className="text-[12px] text-[var(--muted)]">@{f.handle}</div>
                  </div>
                </Link>
              ))}
            </div>
          )}
          <p className="mt-4 text-[11px] text-[var(--muted)]">Messages stay on this device.</p>
        </div>
      }
    >
      {!activePeer ? (
        <div className="rounded-[19px] border border-[var(--line)] bg-[var(--card)] p-12 text-center">
          <h2 className="text-[18px] font-bold">No conversations yet</h2>
          <p className="mt-1 text-[14px] text-[var(--muted)]">Add a friend to send a message.</p>
          <Link href="/friends" className="mt-4 inline-flex h-10 items-center rounded-full bg-[var(--brand)] px-5 text-[14px] font-semibold text-[var(--on-brand)]">
            Find friends
          </Link>
        </div>
      ) : (
        <div className="rounded-[21px] border border-[var(--line)] bg-[var(--card)] flex flex-col min-h-[480px]">
          <div className="flex items-center gap-3 border-b border-[var(--line)] px-5 py-3.5">
            <Avatar index={activePeer.avatarIndex} name={activePeer.name} size={38} />
            <div>
              <div className="font-bold text-[15px]">{activePeer.name}</div>
              <div className="text-[12px] text-[var(--muted)]">@{activePeer.handle}</div>
            </div>
          </div>

          <div className="flex-1 p-5 flex flex-col gap-3 overflow-y-auto">
            {messages.length === 0 ? (
              <p className="text-center text-[13px] text-[var(--muted)] py-8">Start the conversation with {activePeer.name.split(' ')[0]}.</p>
            ) : (
              messages.map((m) => {
                const isMe = m.fromId === me.id;
                return (
                  <div
                    key={m.id}
                    className={`max-w-[78%] rounded-[16px] px-4 py-2.5 text-[14px] ${
                      isMe ? 'ml-auto bg-[var(--brand)] text-[var(--on-brand)] font-medium' : 'bg-[var(--surface)] text-[var(--ink)]'
                    }`}
                  >
                    <div>{m.text}</div>
                    <div className={`mt-1 text-[11px] ${isMe ? 'text-[#0D1117]/70' : 'text-[var(--muted)]'}`}>
                      {formatRelativeTime(m.minutesAgo)}
                    </div>
                  </div>
                );
              })
            )}
          </div>

          <div className="flex items-center gap-2 border-t border-[var(--line)] p-3.5">
            <input
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && draft.trim()) {
                  sendDM(activePeer.id, draft);
                  setDraft('');
                }
              }}
              placeholder="Write a message..."
              className="h-11 flex-1 rounded-full border border-[var(--line)] bg-[var(--surface)] px-4 text-[14px]"
            />
            <button
              type="button"
              disabled={!draft.trim()}
              onClick={() => {
                sendDM(activePeer.id, draft);
                setDraft('');
              }}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[var(--brand)] text-[var(--on-brand)] disabled:opacity-45 cursor-pointer"
            >
              <PaperPlaneRight size={18} weight="fill" />
            </button>
          </div>
        </div>
      )}
    </AppShell>
  );
}
