'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { AuthSplitLayout } from '@/components/AuthSplitLayout';

export default function JoinPage() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [refCode, setRefCode] = useState('');

  return (
    <AuthSplitLayout title="Create your account" subtitle="Start fresh with one calm habit today.">
      <form
        className="flex flex-col gap-3.5"
        onSubmit={(e) => {
          e.preventDefault();
          router.push('/verify');
        }}
      >
        <input required value={name} onChange={(e) => setName(e.target.value)} placeholder="First name" className="h-12 rounded-[12px] border border-[var(--line)] bg-[var(--surface)] px-4 text-[15px]" />
        <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" className="h-12 rounded-[12px] border border-[var(--line)] bg-[var(--surface)] px-4 text-[15px]" />
        <input required type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Demo password" className="h-12 rounded-[12px] border border-[var(--line)] bg-[var(--surface)] px-4 text-[15px]" />
        <input value={refCode} onChange={(e) => setRefCode(e.target.value)} placeholder="Referral code (optional)" className="h-12 rounded-[12px] border border-[var(--line)] bg-[var(--surface)] px-4 text-[15px]" />
        <button type="submit" className="mt-1 h-12 rounded-full bg-[var(--brand)] text-[15px] font-semibold text-[var(--on-brand)] cursor-pointer">
          Sign up
        </button>
        <Link href="/login" className="text-center text-[13px] font-semibold text-[var(--link)] hover:underline">
          Back to login
        </Link>
      </form>
    </AuthSplitLayout>
  );
}
