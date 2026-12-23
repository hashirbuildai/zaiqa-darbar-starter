import { useState } from 'react';
import { UtensilsCrossed } from 'lucide-react';

interface DishImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  loading?: 'eager' | 'lazy';
  fallbackLabel?: string;
}

export function DishImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  loading = 'lazy',
  fallbackLabel,
}: DishImageProps) {
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  if (hasError) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center bg-[#211E1A] text-center px-4 overflow-hidden ${className}`}
        role="img"
        aria-label={alt}
      >
        <div
          className="absolute inset-0 bg-gradient-to-br from-[#2B2319] via-[#1E1A15] to-[#151310]"
          aria-hidden="true"
        />
        <UtensilsCrossed className="relative h-7 w-7 text-[#E3A03B]/80 mb-2" strokeWidth={1.5} />
        <span className="relative font-serif text-lg text-[#F5F0E6]/90 leading-tight">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#211E1A] ${className}`}>
      {!isLoaded && (
        <div
          className="absolute inset-0 bg-gradient-to-br from-[#211E1A] via-[#2A2621] to-[#1A1815]"
          aria-hidden="true"
        />
      )}
      <img
        src={src}
        alt={alt}
        loading={loading}
        referrerPolicy="no-referrer"
        onLoad={() => setIsLoaded(true)}
        onError={() => setHasError(true)}
        className={`h-full w-full object-cover transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isLoaded ? 'opacity-100' : 'opacity-0'
        } ${imgClassName}`}
      />
    </div>
  );
}
