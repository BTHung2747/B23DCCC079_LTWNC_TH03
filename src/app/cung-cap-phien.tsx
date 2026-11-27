'use client';

import { SessionProvider, useSession } from 'next-auth/react';
import { usePathname } from 'next/navigation';
import { useEffect, useRef } from 'react';
import type { ReactNode } from 'react';

function DongBoPhien({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const { update } = useSession();
  const refreshSession = useRef(update);

  useEffect(() => { refreshSession.current = update; }, [update]);
  useEffect(() => { void refreshSession.current(); }, [pathname]);

  return children;
}

export default function CungCapPhien({ children }: { children: ReactNode }) {
  return <SessionProvider><DongBoPhien>{children}</DongBoPhien></SessionProvider>;
}
