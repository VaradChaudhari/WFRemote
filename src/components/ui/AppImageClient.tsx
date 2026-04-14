'use client';

import { useMemo, useState } from 'react';
import AppImage from '@/components/ui/AppImage';

type Props = React.ComponentProps<typeof AppImage>;

export default function AppImageClient({ src, fallbackSrc = '/wfremote-logo.png', ...props }: Props) {
  const [broken, setBroken] = useState(false);

  const resolvedSrc = useMemo(() => {
    const candidate = src && src.trim() ? src : fallbackSrc;
    return broken ? fallbackSrc : candidate;
  }, [broken, fallbackSrc, src]);

  // For <img> fallback branch inside `AppImage`, we still need a way
  // to recover from 404s; `AppImage` can't attach handlers in RSC.
  // Here we force the safe fallback by swapping `src` in state.
  return (
    <span
      className={props.className}
      onErrorCapture={() => setBroken(true)}
      style={props.style}
    >
      <AppImage src={resolvedSrc} fallbackSrc={fallbackSrc} {...props} />
    </span>
  );
}

