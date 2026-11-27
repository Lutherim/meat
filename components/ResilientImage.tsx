'use client';

import React, {useState} from 'react';
import Image from 'next/image';
import {Flame} from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  priority?: boolean;
  sizes?: string;
  sampleLabel?: string;
}

export default function ResilientImage({
  src,
  alt,
  className = 'object-cover',
  containerClassName = 'relative w-full h-full overflow-hidden bg-[#141210]',
  priority = false,
  sizes = '(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw',
  sampleLabel,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <div className={containerClassName}>
      {!hasError ? (
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes={sizes}
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className={`transition-transform duration-500 ease-out ${className}`}
        />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-[#1C1917] via-[#141210] to-[#0B0A09] p-6 text-center">
          <Flame className="w-8 h-8 text-[#D4AF37]/70 mb-2" />
          <p className="text-xs font-medium text-[#D6CFC2] max-w-[200px]">{alt}</p>
        </div>
      )}

      {sampleLabel && (
        <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/85 via-black/50 to-transparent px-3.5 py-2.5 pointer-events-none">
          <p className="text-[11px] tracking-wide text-[#D6CFC2]/90">
            {sampleLabel}
          </p>
        </div>
      )}
    </div>
  );
}
