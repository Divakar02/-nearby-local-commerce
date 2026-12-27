import React, { useState } from 'react';
import { Store } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  alt,
  className = '',
  fallbackTitle,
}) => {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-1.5 bg-[#EAECE7] dark:bg-[#22322B] text-[#5D6460] dark:text-[#9AA69F] ${className}`}
      >
        <Store className="w-6 h-6 opacity-70" aria-hidden="true" />
        {fallbackTitle && (
          <span className="text-[11px] font-medium px-2 text-center truncate max-w-full">
            {fallbackTitle}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
};
