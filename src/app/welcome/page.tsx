import Link from 'next/link';
import { AuthSplitLayout } from '@/components/AuthSplitLayout';

export default function WelcomePage() {
  return (
    <AuthSplitLayout
      title="Welcome to EkSpark"
      subtitle="Build steady habits, run quiet focus sprints, and keep progress shared with the people you trust."
    >
      <div className="flex flex-col gap-3">
        <Link
          href="/join"
          className="flex h-12 items-center justify-center rounded-full bg-[var(--brand)] text-[15px] font-semibold text-[var(--on-brand)] hover:bg-[var(--brand-hover)]"
        >
          Get started
        </Link>
        <Link
          href="/login"
          className="flex h-12 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--surface)] text-[15px] font-semibold text-[var(--ink)] hover:border-[var(--link)]/50"
        >
          Log in
        </Link>
        <Link
          href="/together"
          className="mt-2 flex h-11 items-center justify-center text-[14px] font-semibold text-[var(--link)] hover:underline"
        >
          Explore demo
        </Link>
      </div>
    </AuthSplitLayout>
  );
}
