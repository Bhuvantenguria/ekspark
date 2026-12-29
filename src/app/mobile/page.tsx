'use client';

import { ArrowSquareOut } from '@phosphor-icons/react';
import Link from 'next/link';
import { useState } from 'react';
import { Logo } from '@/components/layout/Logo';

export default function MobilePreviewPage() {
  const [width, setWidth] = useState<360 | 393 | 430>(393);

  return (
    <div className="min-h-screen bg-[#070a0f] text-[var(--ink)] flex flex-col items-center py-6 px-4">
      <div className="mb-5 flex w-full max-w-[680px] flex-wrap items-center justify-between gap-3 rounded-full border border-[var(--line)] bg-[var(--surface)] px-4 py-2">
        <div className="flex items-center gap-2.5">
          <Logo compact />
          <span className="font-bold text-[14px]">EkSpark · Mobile</span>
        </div>

        <div className="flex items-center gap-1">
          {([360, 393, 430] as const).map((w) => (
            <button
              key={w}
              type="button"
              onClick={() => setWidth(w)}
              className={`h-8 rounded-full px-3 text-[12px] font-bold tabular-nums cursor-pointer ${
                width === w ? 'bg-[var(--brand)] text-[var(--on-brand)]' : 'text-[var(--muted)] hover:text-[var(--ink)]'
              }`}
            >
              {w}
            </button>
          ))}
        </div>

        <Link
          href="/together"
          className="inline-flex items-center gap-1 text-[13px] font-semibold text-[var(--link)] hover:underline"
        >
          <span>Desktop view</span>
          <ArrowSquareOut size={15} />
        </Link>
      </div>

      <div
        className="overflow-hidden rounded-[36px] border-[8px] border-[#1f2933] bg-[var(--bg)] shadow-2xl transition-all duration-200"
        style={{ width, height: 780, maxWidth: '100%' }}
      >
        <iframe
          src="/together"
          title="EkSpark Mobile Preview"
          className="h-full w-full border-0"
        />
      </div>
    </div>
  );
}
