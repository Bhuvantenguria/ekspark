'use client';

import { cn } from '@/lib/utils';

interface AvatarProps {
  index: number;
  name: string;
  size?: number;
  className?: string;
}

/**
 * Renders a circular portrait from the generated 3x3 sprite sheet (/images/people.jpg).
 */
export function Avatar({ index, name, size = 40, className }: AvatarProps) {
  const safeIdx = ((index % 9) + 9) % 9;
  const col = safeIdx % 3;
  const row = Math.floor(safeIdx / 3);
  const posX = col * 50; // 0%, 50%, 100%
  const posY = row * 50; // 0%, 50%, 100%

  return (
    <span
      role="img"
      aria-label={name}
      className={cn(
        'inline-block shrink-0 rounded-full border border-[var(--line)] bg-[var(--surface)] bg-no-repeat',
        className
      )}
      style={{
        width: size,
        height: size,
        backgroundImage: 'url(/images/people.jpg)',
        backgroundSize: '300% 300%',
        backgroundPosition: `${posX}% ${posY}%`,
      }}
    />
  );
}
