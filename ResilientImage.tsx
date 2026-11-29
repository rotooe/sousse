import React, { useState } from 'react';
import { Compass } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  objectPosition?: string;
  loading?: 'eager' | 'lazy';
  style?: React.CSSProperties;
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  className = '',
  objectPosition = 'center center',
  loading = 'lazy',
  style,
}) => {
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#071A2B] via-[#0B253C] to-[#0D7377]/70 p-6 text-center text-[#F7F4EE] ${className}`}
        role="img"
        aria-label={alt}
      >
        <Compass className="h-7 w-7 text-[#C89B3C] mb-3 opacity-80" strokeWidth={1.25} />
        <p className="font-serif text-lg tracking-wide text-[#F7F4EE]/90 max-w-xs">{alt}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onLoad={() => setIsLoaded(true)}
      onError={() => setHasError(true)}
      style={{ objectPosition, ...style }}
      className={`transition-opacity duration-500 ${isLoaded ? 'opacity-100' : 'opacity-90'} ${className}`}
    />
  );
};
