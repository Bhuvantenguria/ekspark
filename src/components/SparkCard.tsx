'use client';

import {
  BookmarkSimple,
  ChatCircle,
  DotsThree,
  Flag,
  Lightning,
  ShareNetwork,
  Trash,
} from '@phosphor-icons/react';
import Link from 'next/link';
import { useState } from 'react';
import type { SparkPost } from '@/data/seedData';
import { formatRelativeTime } from '@/lib/utils';
import { useEkSparkStore } from '@/store/useEkSparkStore';
import { Avatar } from './layout/Avatar';

function badgeClass(badge?: string): string {
  if (badge === 'Question') return 'bg-[var(--ask-bg)] text-[var(--ask-text)]';
  if (badge?.includes('focus') || badge === 'Writing' || badge === 'Weekly review') {
    return 'bg-[var(--studied-bg)] text-[var(--studied-text)]';
  }
  return 'bg-[var(--tint)] text-[var(--link)]';
}

export function SparkCard({ post, compact = false }: { post: SparkPost; compact?: boolean }) {
  const people = useEkSparkStore((s) => s.people);
  const me = useEkSparkStore((s) => s.getMe());
  const toggleLike = useEkSparkStore((s) => s.toggleSparkLike);
  const toggleSave = useEkSparkStore((s) => s.toggleSparkSave);
  const deleteSpark = useEkSparkStore((s) => s.deleteSpark);
  const showToast = useEkSparkStore((s) => s.showToast);
  const [menuOpen, setMenuOpen] = useState(false);

  const author = people.find((p) => p.id === post.authorId) ?? {
    id: post.authorId,
    name: 'EkSpark Member',
    handle: post.authorId,
    avatarIndex: 0,
  };
  const isOwn = post.authorId === me.id;

  return (
    <article className="border-b border-[var(--line)] py-4 last:border-b-0">
      <div className="flex gap-3">
        <Link href={isOwn ? '/profile' : `/profile/${author.id}`} className="shrink-0">
          <Avatar index={author.avatarIndex} name={author.name} size={40} />
        </Link>

        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-[14px]">
              <Link
                href={isOwn ? '/profile' : `/profile/${author.id}`}
                className="font-bold text-[15px] text-[var(--ink)] hover:underline"
              >
                {author.name}
              </Link>
              <span className="text-[var(--muted)]">@{author.handle}</span>
              <span className="text-[var(--muted)]">·</span>
              <span className="text-[var(--muted)]">{formatRelativeTime(post.minutesAgo)}</span>
              {post.audience === 'Public' && (
                <span className="ml-1 rounded-full bg-[var(--surface)] px-2 py-0.5 text-[11px] font-medium text-[var(--muted)]">
                  Public
                </span>
              )}
            </div>

            <div className="relative">
              <button
                type="button"
                onClick={() => setMenuOpen((v) => !v)}
                aria-label="More options"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[var(--muted)] hover:bg-[var(--surface)] hover:text-[var(--ink)] cursor-pointer"
              >
                <DotsThree size={20} weight="bold" />
              </button>
              {menuOpen && (
                <div className="absolute right-0 mt-1 w-40 rounded-[12px] border border-[var(--line)] bg-[var(--surface)] p-1.5 shadow-xl z-20">
                  {isOwn ? (
                    <button
                      type="button"
                      onClick={() => {
                        setMenuOpen(false);
                        deleteSpark(post.id);
                      }}
                      className="flex w-full items-center gap-2 rounded-[8px] px-3 py-2 text-[13px] font-medium text-[var(--danger)] hover:bg-[var(--bg)]/60 cursor-pointer"
                    >
                      <Trash size={16} />
                      <span>Delete</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        setMenuOpen(false);
                        showToast('Report submitted (demo)');
                      }}
                      className="flex w-full items-center gap-2 rounded-[8px] px-3 py-2 text-[13px] font-medium text-[var(--ink)] hover:bg-[var(--bg)]/60 cursor-pointer"
                    >
                      <Flag size={16} />
                      <span>Report Spark</span>
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>

          {post.badge && (
            <div className="mt-1.5">
              <span className={`inline-block rounded-[8px] px-2.5 py-0.5 text-[12px] font-semibold ${badgeClass(post.badge)}`}>
                {post.badge}
              </span>
            </div>
          )}

          <Link href={`/spark/${post.id}`} className="block mt-2">
            <p className="text-[16px] leading-[24px] text-[var(--ink)] whitespace-pre-wrap">{post.text}</p>
          </Link>

          <div className="mt-3 flex items-center justify-between max-w-[360px]">
            <button
              type="button"
              onClick={() => toggleLike(post.id)}
              aria-label="Charge Spark"
              className={`inline-flex h-9 items-center gap-1.5 rounded-full px-2.5 text-[13px] font-semibold transition-colors cursor-pointer ${
                post.liked ? 'text-[var(--link)] bg-[var(--tint)]/60' : 'text-[var(--muted)] hover:bg-[var(--surface)] hover:text-[var(--ink)]'
              }`}
            >
              <Lightning size={18} weight={post.liked ? 'fill' : 'regular'} />
              <span className="tabular-nums">{post.likes}</span>
            </button>

            <Link
              href={`/spark/${post.id}`}
              aria-label="Replies"
              className="inline-flex h-9 items-center gap-1.5 rounded-full px-2.5 text-[13px] font-semibold text-[var(--muted)] hover:bg-[var(--surface)] hover:text-[var(--ink)] transition-colors"
            >
              <ChatCircle size={18} weight="regular" />
              <span className="tabular-nums">{post.replies.length}</span>
            </Link>

            <button
              type="button"
              onClick={() => {
                navigator.clipboard?.writeText(`${window.location.origin}/spark/${post.id}`).catch(() => {});
                showToast('Spark link copied');
              }}
              aria-label="Share Spark"
              className="inline-flex h-9 items-center justify-center rounded-full px-2.5 text-[var(--muted)] hover:bg-[var(--surface)] hover:text-[var(--ink)] transition-colors cursor-pointer"
            >
              <ShareNetwork size={18} weight="regular" />
            </button>

            {!compact && (
              <button
                type="button"
                onClick={() => toggleSave(post.id)}
                aria-label="Bookmark Spark"
                className={`inline-flex h-9 items-center justify-center rounded-full px-2.5 transition-colors cursor-pointer ${
                  post.saved ? 'text-[var(--link)] bg-[var(--tint)]/60' : 'text-[var(--muted)] hover:bg-[var(--surface)] hover:text-[var(--ink)]'
                }`}
              >
                <BookmarkSimple size={18} weight={post.saved ? 'fill' : 'regular'} />
              </button>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
