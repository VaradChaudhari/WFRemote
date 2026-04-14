'use client';

import { useEffect } from 'react';
import { initializeTabSessionIsolation } from '@/lib/client-auth';

export default function TabSessionBootstrap() {
  useEffect(() => {
    void initializeTabSessionIsolation();
  }, []);

  return null;
}

