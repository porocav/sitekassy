import { useState } from 'react';
import { STUDIO_ASSETS } from '../data/studioData';

interface BrandLogoProps {
  variant?: 'light' | 'dark';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

/* Native transparent logo dimensions: 496 x 181 (~2.74:1 aspect ratio) */
const SIZE_MAP = {
  sm: 'h-[40px] w-auto',
  md: 'h-[48px] w-auto',
  lg: 'h-[62px] w-auto',
} as const;

export function BrandLogo({
  variant = 'light',
  size = 'md',
  className = '',
}: BrandLogoProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <span
        className={`font-serif text-2xl font-medium tracking-tight whitespace-nowrap shrink-0 ${
          variant === 'dark' ? 'text-[#FAF8F5]' : 'text-[#262220]'
        } ${className}`}
      >
        Kassy Araújo
      </span>
    );
  }

  return (
    <img
      src={STUDIO_ASSETS.logo}
      alt="Kassy Araújo — Designer de Sobrancelhas"
      width={496}
      height={181}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`object-contain shrink-0 select-none ${SIZE_MAP[size]} ${
        variant === 'dark'
          ? 'brightness-[1.22] drop-shadow-[0_1px_8px_rgba(38,34,32,0.35)]'
          : ''
      } ${className}`}
    />
  );
}
