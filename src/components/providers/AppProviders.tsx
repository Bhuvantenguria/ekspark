'use client';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState, type ReactNode } from 'react';
import { useEkSparkStore } from '@/store/useEkSparkStore';

const HASH_TO_ROUTE: Record<string, string> = {
  '#feed': '/',
  '#feed/friends': '/?tab=friends',
  '#compose': '/?compose=1',
  '#today': '/today',
  '#together': '/together',
  '#together/ongoing': '/together/ongoing',
  '#together/prizes': '/together/prizes',
  '#together/request': '/together/request',
  '#mentor': '/mentor',
  '#focus': '/focus',
  '#group': '/focus/group',
  '#group/demo': '/focus/group/demo',
  '#leaderboard': '/focus/leaderboard',
  '#workspace': '/workspace',
  '#calendar': '/calendar',
  '#tasks': '/tasks',
  '#habits': '/habits',
  '#notes': '/notes',
  '#journal': '/journal',
  '#saved': '/saved',
  '#profile': '/profile',
  '#friends': '/friends',
  '#chat': '/chat',
  '#plans': '/plans',
  '#settings': '/settings',
  '#welcome': '/welcome',
  '#login': '/login',
  '#join': '/join',
  '#verify': '/verify',
  '#setup': '/setup',
  '#recover': '/recover',
};

function resolveHashToPath(hash: string): string | null {
  if (!hash) return null;
  if (HASH_TO_ROUTE[hash]) return HASH_TO_ROUTE[hash];
  if (hash.startsWith('#together/')) return `/together/${hash.replace('#together/', '')}`;
  if (hash.startsWith('#spark/')) return `/spark/${hash.replace('#spark/', '')}`;
  if (hash.startsWith('#profile/')) return `/profile/${hash.replace('#profile/', '')}`;
  if (hash.startsWith('#chat/')) return `/chat/${hash.replace('#chat/', '')}`;
  if (hash.startsWith('#group/')) return `/focus/group/${hash.replace('#group/', '')}`;
  return null;
}

export function AppProviders({ children }: { children: ReactNode }) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: { staleTime: 30_000, retry: 1 },
        },
      })
  );

  const router = useRouter();
  const pathname = usePathname();
  const hydrate = useEkSparkStore((s) => s.hydrate);
  const tickSoloTimer = useEkSparkStore((s) => s.tickSoloTimer);
  const tickGroupRoom = useEkSparkStore((s) => s.tickGroupRoom);
  const demoMode = useEkSparkStore((s) => s.demoMode);

  useEffect(() => {
    hydrate();
  }, [hydrate]);

  // Clear TanStack cache when switching between Maya & Sam demo accounts (per Notion contract §05).
  useEffect(() => {
    queryClient.clear();
  }, [demoMode, queryClient]);

  // Support hash URLs from prototype links (e.g. /?demo=new#feed, /?demo=full#together/prizes).
  useEffect(() => {
    const syncHash = () => {
      const target = resolveHashToPath(window.location.hash);
      if (target && target !== pathname && pathname !== '/mobile') {
        router.replace(target);
      }
    };
    syncHash();
    window.addEventListener('hashchange', syncHash);
    return () => window.removeEventListener('hashchange', syncHash);
  }, [pathname, router]);

  // Unified 1-second tick for Solo & Group Focus timers.
  useEffect(() => {
    const timer = setInterval(() => {
      tickSoloTimer();
      tickGroupRoom();
    }, 1000);
    return () => clearInterval(timer);
  }, [tickSoloTimer, tickGroupRoom]);

  return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>;
}
