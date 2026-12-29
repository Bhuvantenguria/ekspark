'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { AuthSplitLayout } from '@/components/AuthSplitLayout';

export default function VerifyPage() {
  const router = useRouter();
  const [code, setCode] = useState('');
  const [error, setError] = useState('');

  return (
    <AuthSplitLayout title="Check your email" subtitle="Enter the demo code 123456. No email was sent.">
      <form
        className="flex flex-col gap-4"
        onSubmit={(e) => {
          e.preventDefault();
          if (code.trim() !== '123456') {
            setError('Enter 123456 to continue in demo mode.');
            return;
          }
          router.push('/setup');
        }}
      >
        <input
          value={code}
          onChange={(e) => { setCode(e.target.value); setError(''); }}
          placeholder="Verification code"
          className="h-12 rounded-[12px] border border-[var(--line)] bg-[var(--surface)] px-4 text-[18px] font-bold tracking-[0.2em] text-center tabular-nums"
        />
        {error && <p className="text-[13px] font-semibold text-[var(--danger)]">{error}</p>}
        <button type="submit" className="h-12 rounded-full bg-[var(--brand)] text-[15px] font-semibold text-[var(--on-brand)] cursor-pointer">
          Verify
        </button>
      </form>
    </AuthSplitLayout>
  );
}
