import React, { useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'eager' | 'lazy';
  fallbackLabel?: string;
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  className = '',
  loading = 'lazy',
  fallbackLabel,
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative flex flex-col items-center justify-center bg-[#011936] blueprint-grid-dark text-white/80 p-6 overflow-hidden ${className}`}
      >
        <svg
          width="48"
          height="48"
          viewBox="0 0 48 48"
          fill="none"
          aria-hidden="true"
          className="mb-3 text-[#0197F6]"
        >
          <path d="M8 40H40" stroke="currentColor" strokeWidth="1.5" />
          <path d="M14 40V14L38 8" stroke="currentColor" strokeWidth="1.5" />
          <path d="M14 22L28 10.5" stroke="currentColor" strokeWidth="1.5" />
          <path d="M32 9.5V26" stroke="#D7263D" strokeWidth="1.5" strokeDasharray="3 3" />
          <path d="M29 26H35L32 31L29 26Z" stroke="#D7263D" strokeWidth="1.5" />
        </svg>
        <span className="font-mono text-xs tracking-wide text-[#DCE6EF] text-center max-w-xs">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
};
