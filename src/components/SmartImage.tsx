"use client";

import Image from "next/image";
import { useState } from "react";

/**
 * Resized WebP version of a remote photo. If the optimizer refuses it (for
 * example when the monthly Vercel quota is used up), the original is shown.
 */
export function SmartImage({
  src,
  alt,
  sizes,
  className,
  priority = false,
  onClick,
}: {
  src: string;
  alt: string;
  /** How wide the photo is on screen, as in the HTML `sizes` attribute. */
  sizes: string;
  className?: string;
  /** Set for the main photo at the top of a page; others load lazily. */
  priority?: boolean;
  onClick?: () => void;
}) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  return (
    <Image
      src={src}
      alt={alt}
      // Only reserves a shape; the real size comes from className.
      width={1200}
      height={750}
      sizes={sizes}
      priority={priority}
      unoptimized={failedSrc === src}
      onError={() => setFailedSrc(src)}
      onClick={onClick}
      className={className}
    />
  );
}
