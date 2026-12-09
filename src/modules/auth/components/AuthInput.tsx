"use client";

import { Input } from "@/components/ui/input";
import { forwardRef } from "react";
import { cn } from "@/lib/utils";

interface AuthInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  className?: string;
}

export const AuthInput = forwardRef<HTMLInputElement, AuthInputProps>(
  ({ className, ...props }, ref) => (
    <Input
      ref={ref}
      className={cn(
        "rounded-xl border-0 bg-muted/70 text-foreground placeholder:text-muted-foreground/70 ring-1 ring-zinc-200/60 focus-visible:ring-2 focus-visible:ring-primary/50 dark:ring-white/[0.06]",
        className
      )}
      {...props}
    />
  )
);

AuthInput.displayName = "AuthInput";
