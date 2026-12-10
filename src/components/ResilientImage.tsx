import React, { useState } from 'react';

interface ResilientImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
  fallbackLabel?: string;
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  fallbackLabel,
  className = '',
  ...rest
}) => {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-light-surface-container-low via-light-surface-container to-blush-ribbon/40 text-light-primary p-4 text-center ${className}`}
      >
        <svg
          className="w-8 h-6 opacity-75"
          viewBox="0 0 36 22"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M18 11C14 5 5 3 4 9C3 14 12 14 18 11Z" />
          <path d="M18 11C22 5 31 3 32 9C33 14 24 14 18 11Z" />
          <path d="M16.5 12.5L12 20" />
          <path d="M19.5 12.5L24 20" />
          <circle cx="18" cy="11" r="1.5" fill="currentColor" />
        </svg>
        <span className="font-display text-body-sm text-light-on-surface-variant line-clamp-2">
          {fallbackLabel || alt}
        </span>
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
      {...rest}
    />
  );
};
