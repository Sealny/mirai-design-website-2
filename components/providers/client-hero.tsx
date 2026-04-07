'use client';

import dynamic from 'next/dynamic';

export const ClientHero = dynamic(
  () => import('@/components/hero/EtherealBeamsHero').then((m) => m.EtherealBeamsHero),
  { ssr: false }
);
