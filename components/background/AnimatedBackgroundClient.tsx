'use client';

import dynamic from 'next/dynamic';

export const AnimatedBackgroundClient = dynamic(
  () => import('./AnimatedBackground').then(mod => mod.AnimatedBackground),
  { ssr: false }
);
