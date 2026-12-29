'use client';

import { ArrowLeft, PaperPlaneRight } from '@phosphor-icons/react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useState } from 'react';
import { AppShell } from '@/components/layout/AppShell';
import { Avatar } from '@/components/layout/Avatar';
import { FeedRightAside } from '@/components/RightAside';
import { SparkCard } from '@/components/SparkCard';
import { formatRelativeTime } from '@/lib/utils';
import { useEkSparkStore } from '@/store/useEkSparkStore';

export default function SparkDetailPage() {
  const { id } = useParams<{ id: string }>();
  const post = useEkSparkStore((s) => s.sparks.find((p) => p.id === id));
  const people = useEkSparkStore((s) => s.people);
  const addReply = useEkSparkStore((s) => s.addSparkReply);
  const [replyText, setReplyText] = useState('');

  if (!post) {
    return (
      <AppShell title="Spark" aside={<FeedRightAside />}>
        <Link href="/" className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[var(--link)] mb-4">
          <ArrowLeft size={16} weight="bold" /> Back to Home
        </Link>
        <div className="rounded-[19px] border border-[var(--line)] bg-[var(--card)] p-8 text-center">
          <h2 className="text-[18px] font-bold">Spark not found</h2>
          <p className="mt-1 text-[14px] text-[var(--muted)]">It may have been deleted or isn’t visible in this demo account.</p>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell title="Spark" aside={<FeedRightAside />}>
      <Link href="/" className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[var(--link)] mb-3">
        <ArrowLeft size={16} weight="bold" /> Back to Home
      </Link>

      <div className="rounded-[19px] border border-[var(--line)] bg-[var(--card)] px-4">
        <SparkCard post={post} />
      </div>

      <div className="mt-5">
        <h2 className="text-[16px] font-bold mb-3">Replies ({post.replies.length})</h2>
        <div className="flex gap-2 mb-4">
          <input
            value={replyText}
            onChange={(e) => setReplyText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && replyText.trim()) {
                addReply(post.id, replyText);
                setReplyText('');
              }
            }}
            placeholder="Write a kind reply…"
            className="h-11 flex-1 rounded-full border border-[var(--line)] bg-[var(--surface)] px-4 text-[14px]"
          />
          <button
            type="button"
            disabled={!replyText.trim()}
            onClick={() => {
              addReply(post.id, replyText);
              setReplyText('');
            }}
            className="inline-flex h-11 items-center gap-1.5 rounded-full bg-[var(--brand)] px-5 text-[14px] font-semibold text-[var(--on-brand)] disabled:opacity-45 cursor-pointer"
          >
            <PaperPlaneRight size={16} weight="fill" />
            Reply
          </button>
        </div>

        <div className="flex flex-col gap-2.5">
          {post.replies.map((r) => {
            const author = people.find((p) => p.id === r.authorId) ?? { name: 'Member', handle: r.authorId, avatarIndex: 1 };
            return (
              <div key={r.id} className="flex gap-3 rounded-[15px] border border-[var(--line)] bg-[var(--card)] p-3.5">
                <Avatar index={author.avatarIndex} name={author.name} size={34} />
                <div>
                  <div className="flex items-center gap-1.5 text-[13px]">
                    <span className="font-bold">{author.name}</span>
                    <span className="text-[var(--muted)]">@{author.handle}</span>
                    <span className="text-[var(--muted)]">· {formatRelativeTime(r.minutesAgo)}</span>
                  </div>
                  <p className="mt-1 text-[14px] text-[var(--ink)]">{r.text}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </AppShell>
  );
}
