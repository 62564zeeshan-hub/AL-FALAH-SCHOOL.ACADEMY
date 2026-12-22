import { useState } from 'react';

interface BrandLogoProps {
  customLogoUrl: string | null;
  alt: string;
  size?: 'sm' | 'md' | 'lg';
}

export function BrandLogo({ customLogoUrl, alt, size = 'md' }: BrandLogoProps) {
  const [imgFailed, setImgFailed] = useState(false);

  const dims =
    size === 'sm'
      ? 'h-9 w-9'
      : size === 'lg'
        ? 'h-16 w-16'
        : 'h-11 w-11';

  if (customLogoUrl && !imgFailed) {
    return (
      <div
        className={`${dims} shrink-0 overflow-hidden rounded-lg bg-white border border-slate-200 flex items-center justify-center`}
      >
        <img
          src={customLogoUrl}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="h-full w-full object-contain"
        />
      </div>
    );
  }

  return (
    <div
      className={`${dims} shrink-0 flex items-center justify-center`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-full"
      >
        <path
          d="M32 4L8 13V30.5C8 44.5 18.2 55.9 32 60C45.8 55.9 56 44.5 56 30.5V13L32 4Z"
          fill="#0F2942"
          stroke="#D4AF37"
          strokeWidth="2.5"
        />
        <path
          d="M32 10.5L13.5 17.5V30.5C13.5 41.3 21.3 50.2 32 53.7C42.7 50.2 50.5 41.3 50.5 30.5V17.5L32 10.5Z"
          fill="#091A2B"
          stroke="#0D7A5F"
          strokeWidth="1.5"
        />
        <path
          d="M22 41L29.2 21H32.2L26 41H22ZM24.2 33.8H30.8V36.4H24.2V33.8ZM33.8 41V21H42.6V23.8H36.9V29.8H41.9V32.5H36.9V41H33.8Z"
          fill="#FFFFFF"
        />
        <path
          d="M24 45.5C26.5 44.5 29.2 44.5 32 45.8C34.8 44.5 37.5 44.5 40 45.5"
          stroke="#D4AF37"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
