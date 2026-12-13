import { memo, useEffect, useState } from 'react';
import { ImageOff } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  priority?: boolean;
  loading?: 'eager' | 'lazy';
  decoding?: 'async' | 'sync' | 'auto';
  fetchPriority?: 'high' | 'low' | 'auto';
}

export const ResilientImage = memo(function ResilientImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackTitle = 'Astura Palace Hotel',
  priority = false,
  loading,
  decoding,
  fetchPriority,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full min-h-[220px] bg-gradient-to-br from-[#EDE6D8] via-[#E3D9C6] to-[#D4C7AE] flex flex-col items-center justify-center p-6 text-center text-[#132238]/70"
      >
        <ImageOff className="w-7 h-7 mb-2 opacity-60" aria-hidden="true" />
        <span className="font-serif text-lg font-medium">{fallbackTitle}</span>
        <span className="text-xs mt-1 text-[#132238]/60">Nettuno · Roma</span>
      </div>
    );
  }

  const isPriority = priority || fetchPriority === 'high';
  const resolvedLoading = isPriority ? (loading ?? 'eager') : 'lazy';
  const resolvedDecoding = isPriority ? (decoding ?? 'async') : 'async';
  const resolvedFetchPriority = isPriority ? (fetchPriority ?? 'high') : fetchPriority;

  return (
    <img
      src={src}
      alt={alt}
      loading={resolvedLoading}
      decoding={resolvedDecoding}
      fetchPriority={resolvedFetchPriority}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
});
