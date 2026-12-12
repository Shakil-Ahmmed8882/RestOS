"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";
import { cn } from "@/lib/utils";

interface BaseImageProps extends Omit<ImageProps, "src" | "onError"> {
  src: string | null | undefined;
  fallback?: string;
  containerClassName?: string;
}

const PLACEHOLDER =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' fill='none'/%3E%3Crect x='13' y='15' width='38' height='34' rx='5' fill='none' stroke='%23ff4291' stroke-width='3'/%3E%3Ccircle cx='25' cy='26' r='3.5' fill='%23ff4291'/%3E%3Cpath d='m17 44 11-11 7 7 5-5 8 9' fill='none' stroke='%23ff4291' stroke-width='3' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E";

export function BaseImage({
  src,
  fallback = PLACEHOLDER,
  alt,
  className,
  containerClassName,
  fill,
  ...props
}: BaseImageProps) {
  const [errored, setErrored] = useState(false);
  const finalSrc = !src || errored ? fallback : src;

  return (
    <div className={cn("relative overflow-hidden bg-primary/[0.06] dark:bg-primary/[0.12]", containerClassName)}>
      <Image
        src={finalSrc}
        alt={alt}
        fill={fill}
        onError={() => setErrored(true)}
        className={cn("object-cover", className)}
        {...props}
      />
    </div>
  );
}
