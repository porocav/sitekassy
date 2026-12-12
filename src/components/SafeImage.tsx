import { useState } from 'react';
import { KassyArchMark } from './HallmarkMarks';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  objectPosition?: string;
  loading?: 'eager' | 'lazy';
  fetchPriority?: 'high' | 'low' | 'auto';
  draggable?: boolean;
}

export function SafeImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackTitle,
  objectPosition,
  loading = 'lazy',
  fetchPriority = 'auto',
  draggable,
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#FAF8F5] via-[#F2ECE7] to-[#E6DBD4] text-[#7D5550] p-6 text-center ${className}`}
      >
        <KassyArchMark className="w-16 h-2.5 text-[#9A706A] mb-3" />
        <span className="font-serif text-lg font-medium tracking-wide text-[#262220]">
          {fallbackTitle ?? 'Kassy Araújo'}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding={loading === 'eager' ? 'sync' : 'async'}
      fetchPriority={fetchPriority}
      referrerPolicy="no-referrer"
      draggable={draggable}
      onError={() => setHasError(true)}
      className={className}
      style={objectPosition ? { objectPosition } : undefined}
    />
  );
}
