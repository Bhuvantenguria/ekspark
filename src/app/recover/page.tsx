'use client';

import Link from 'next/link';
import { useState } from 'react';
import { AuthSplitLayout } from '@/components/AuthSplitLayout';

export default function RecoverPage() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  return (
    <AuthSplitLayout title="Reset password" subtitle="Preview the password recovery flow (no email sent).">
      {sent ? (
        <div className="rounded-[16px] border border-[var(--link)]/40 bg-[var(--tint)]/35 p-5">
          <div className="font-bold">Recovery preview complete</div>
          <p className="mt-1 text-[14px] text-[var(--muted)]">If {email} were a live account, a reset link would arrive shortly.</p>
          <Link href="/login" className="mt-4 inline-flex h-10 items-center rounded-full bg-[var(--brand)] px-5 text-[14px] font-semibold text-[var(--on-brand)]">
            Back to login
          </Link>
        </div>
      ) : (
        <form
          className="flex flex-col gap-4"
          onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
          }}
        >
          <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" className="h-12 rounded-[12px] border border-[var(--line)] bg-[var(--surface)] px-4 text-[15px]" />
          <button type="submit" className="h-12 rounded-full bg-[var(--brand)] text-[15px] font-semibold text-[var(--on-brand)] cursor-pointer">
            Preview reset
          </button>
          <Link href="/login" className="text-center text-[13px] font-semibold text-[var(--link)] hover:underline">
            Back to login
          </Link>
        </form>
      )}
    </AuthSplitLayout>
  );
}
