'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { AuthSplitLayout } from '@/components/AuthSplitLayout';
import { useEkSparkStore } from '@/store/useEkSparkStore';

export default function LoginPage() {
  const router = useRouter();
  const setAuthenticated = useEkSparkStore((s) => s.setAuthenticated);
  const [email, setEmail] = useState('maya@example.com');
  const [password, setPassword] = useState('demo-password');

  return (
    <AuthSplitLayout title="Welcome back" subtitle="Sign in to continue your focus streak.">
      <form
        className="flex flex-col gap-4"
        onSubmit={(e) => {
          e.preventDefault();
          setAuthenticated(true);
          router.push('/');
        }}
      >
        <div>
          <label className="mb-1.5 block text-[13px] font-semibold text-[var(--muted)]">Email</label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="h-12 w-full rounded-[12px] border border-[var(--line)] bg-[var(--surface)] px-4 text-[15px]"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-[13px] font-semibold text-[var(--muted)]">Demo password</label>
          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="h-12 w-full rounded-[12px] border border-[var(--line)] bg-[var(--surface)] px-4 text-[15px]"
          />
        </div>
        <button
          type="submit"
          className="mt-1 h-12 rounded-full bg-[var(--brand)] text-[15px] font-semibold text-[var(--on-brand)] hover:bg-[var(--brand-hover)] cursor-pointer"
        >
          Log in
        </button>
        <div className="flex items-center justify-between text-[13px]">
          <Link href="/recover" className="text-[var(--muted)] hover:text-[var(--ink)]">Forgot password?</Link>
          <Link href="/join" className="font-semibold text-[var(--link)] hover:underline">Create a new account</Link>
        </div>
      </form>
    </AuthSplitLayout>
  );
}
