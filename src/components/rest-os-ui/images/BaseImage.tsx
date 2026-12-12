"use client";

import Image from "next/image";
import { useState } from "react";

import { BaseImageProps } from "./types/baseimage.type";
import { ShowIf } from "../guard/ShowIf";

const primaryPlaceholder =
	"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect x='13' y='15' width='38' height='34' rx='5' fill='none' stroke='%23ff4291' stroke-width='3'/%3E%3Ccircle cx='25' cy='26' r='3.5' fill='%23ff4291'/%3E%3Cpath d='m17 44 11-11 7 7 5-5 8 9' fill='none' stroke='%23ff4291' stroke-width='3' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E";

/*=========================================================
// This Base image is layer using next/image
// Handles fallback and loading states, and broken image gracefully.
// 
=========================================================*/
export const BaseImage = (props: BaseImageProps) => {
	const { src, fallback, alt, className, imgClass, ...rest } = props;

	// ── State ─────────────────────────────────────────────
	const [hasError, setHasError] = useState(false);
	const [isLoading, setIsLoading] = useState(true);

	// ── Source ─────────────────────────────────────────────
	const finalSrc = hasError || !src ? fallback || primaryPlaceholder : src;
	const isFallback = hasError || !src;

	return (
		<div className={`relative overflow-hidden ${className}`}>
			{/* ── Loader ── */}
			<ShowIf condition={isLoading}>
				<div
					className="absolute inset-0 animate-pulse skeletonAnimation 
					bg-gradient-to-r from-primary/[0.04] via-primary/[0.10] to-primary/[0.04] dark:from-primary/[0.08] dark:via-primary/[0.16] dark:to-primary/[0.08]"
				/>
			</ShowIf>

			{/* ── Image ── */}
			<Image
				key={src} // 🔥 critical fix: resets internal lifecycle cleanly
				src={finalSrc}
				alt={alt || ""}
				fill
				unoptimized
				{...rest}
				className={`
               ${imgClass}
				${isFallback ? "object-contain p-6 bg-primary/[0.05] dark:bg-primary/[0.12]" : "object-cover"}
				${hasError ? "opacity-75" : "opacity-100"}
        `}
				onError={() => setHasError(true)}
				onLoadingComplete={() => setIsLoading(false)}
			/>
		</div>
	);
};

/* ======================= USAGE EXAMPLE ===================== 
    <div className={inline-block overflow-hidden size-[400px] }>
     <BaseImage src={''} className="w-full h-full" /> 
     </div> 
*/
