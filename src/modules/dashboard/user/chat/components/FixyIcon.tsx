"use client";

import { Icon } from "@iconify/react";
import { cn } from "@/lib/utils";
import { BaseImage } from "@/components/rest-os-ui/images/BaseImage";

interface FixyIconProps {
  size?: number;
  unreadCount?: number;
  isClose?: boolean;
  className?: string;
  discClassName?: string;
  withShadow?: boolean;
}

export function FixyIcon({
  size = 40,
  unreadCount = 0,
  isClose = false,
  className,
  discClassName,
  withShadow = true,
}: FixyIconProps) {
  const badgeLabel = unreadCount > 9 ? "9+" : `${unreadCount}`;

  return (
    <span
      aria-hidden="true"
      className={cn("relative inline-flex shrink-0 items-center justify-center rounded-full", className)}
      style={{
        width: size,
        height: size,
        boxShadow: withShadow
          ? "0 12px 36px hsl(var(--primary) / 0.38), 0 4px 12px rgb(0 0 0 / 0.5)"
          : undefined,
      }}
    >
      <span className={cn("flex h-full w-full items-center justify-center overflow-hidden rounded-full bg-primary", discClassName)}>
        {isClose ? (
          <Icon icon="solar:close-circle-linear" className="h-[42%] w-[42%] text-primary-foreground" />
        ) : (
          <span className="relative h-[72%] w-[72%]">
            <BaseImage
              src="/fixy/fixy-happy-on-color.svg"
              alt=""
              className="h-full w-full bg-transparent"
              imgClass="!object-contain !bg-transparent !p-0"
            />
          </span>
        )}
      </span>
      {unreadCount > 0 && !isClose ? (
        <span className="absolute -right-1 -top-1 inline-flex h-[19px] min-w-[19px] items-center justify-center rounded-full bg-primary px-1 text-[10px] font-semibold leading-none text-primary-foreground ring-2 ring-background">
          {badgeLabel}
        </span>
      ) : null}
    </span>
  );
}
