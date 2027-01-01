import { useState } from 'react';
import { ShieldCheck } from 'lucide-react';

interface ClinicImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  eager?: boolean;
}

export function ClinicImage({
  src,
  alt,
  className = '',
  fallbackLabel = 'Shree Gopal Dental & Care Clinic',
  eager = false,
}: ClinicImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#E5F2F4] via-[#F2F8F9] to-white text-[#0D7A8A] p-6 text-center ${className}`}
      >
        <ShieldCheck className="w-10 h-10 mb-2 opacity-80" aria-hidden="true" />
        <p className="text-sm font-medium text-[#0F2933]">{fallbackLabel}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
