import { useState } from 'react';
import { Compass } from 'lucide-react';

interface TrackVisualProps {
  src: string;
  alt: string;
  title?: string;
  subtitle?: string;
  className?: string;
}

export function TrackVisual({ src, alt, title, subtitle, className = '' }: TrackVisualProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <div
      className={`relative overflow-hidden rounded-xl bg-slate-900 border border-slate-200 ${className}`}
    >
      {!hasError ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className="w-full h-full object-cover"
        />
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-slate-800 via-indigo-950 to-slate-900 text-slate-200 p-6 text-center">
          <Compass className="w-8 h-8 text-indigo-400 mb-2" aria-hidden="true" />
          <p className="text-sm font-medium text-white">{title || alt}</p>
        </div>
      )}

      {(title || subtitle) && (
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/90 via-slate-950/55 to-transparent p-4 sm:p-5">
          {title && (
            <h3 className="text-base sm:text-lg font-semibold text-white tracking-tight">
              {title}
            </h3>
          )}
          {subtitle && (
            <p className="text-xs sm:text-sm text-slate-200 mt-0.5 line-clamp-2">{subtitle}</p>
          )}
        </div>
      )}
    </div>
  );
}
