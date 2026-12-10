import React from 'react';

interface BowLogoProps {
  variant?: 'header' | 'footer' | 'admin';
}

export const BowLogo: React.FC<BowLogoProps> = ({ variant = 'header' }) => {
  if (variant === 'footer') {
    return (
      <div className="flex items-center gap-2">
        <svg
          className="w-6 h-4 text-light-inverse-primary shrink-0"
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
        </svg>
        <span className="font-display text-headline-md text-light-inverse-on-surface">
          Femenique
        </span>
      </div>
    );
  }

  if (variant === 'admin') {
    return (
      <div className="flex flex-col items-start group">
        <div className="flex items-center gap-1.5">
          <svg
            className="w-5 h-3.5 text-light-inverse-primary transition-transform duration-150 group-hover:scale-105"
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
          </svg>
          <span className="font-label text-label-md uppercase text-light-inverse-primary">
            Admin
          </span>
        </div>
        <span className="font-display text-headline-md text-light-inverse-on-surface leading-tight">
          Femenique
        </span>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center group">
      <div className="flex items-center gap-1.5">
        <svg
          className="w-6 h-4 text-light-primary transition-transform duration-150 group-hover:scale-105"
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
        <svg
          className="w-2.5 h-2.5 text-champagne-sparkle"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M12 2L14 10L22 12L14 14L12 22L10 14L2 12L10 10L12 2Z" />
        </svg>
      </div>
      <span className="font-display text-headline-md text-light-primary tracking-tight leading-none whitespace-nowrap">
        Femenique
      </span>
    </div>
  );
};
