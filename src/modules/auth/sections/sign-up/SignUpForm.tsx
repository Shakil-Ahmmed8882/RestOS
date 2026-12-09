"use client";

import { Icon } from "@iconify/react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { ShowIf } from "@/components/common/ShowIf";
import { useSignUp } from "@/modules/auth/hooks/useSignUp";
import { AuthInput } from "@/modules/auth/components/AuthInput";
import { BaseImage } from "@/components/rest-os-ui/images/BaseImage";
import { useMultipageModalSelector } from "@/components/rest-os-ui/modal/multipage-modal/provider/MultipageModalContext";

export function SignUpForm() {
  const { register, handleSubmit, errors, showPassword, setShowPassword, photoPreview, fileInputRef, handlePhotoChange, onSubmit, registerLoading } = useSignUp();
  const { goTo } = useMultipageModalSelector();

  return (
    <div className="w-full space-y-6 p-1 sm:p-2">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-foreground">Create account</h1>
        <p className="text-sm text-muted-foreground">Start your RestOS journey today — it&apos;s free.</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        <div className="space-y-3">
          <Label htmlFor="name">Full Name</Label>
          <AuthInput id="name" placeholder="John Doe" {...register("name")} />
          <ShowIf condition={!!errors.name}>
            <p className="text-xs text-destructive">{errors.name?.message}</p>
          </ShowIf>
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="email">Email</Label>
          <AuthInput id="email" type="email" placeholder="you@example.com" {...register("email")} />
          <ShowIf condition={!!errors.email}>
            <p className="text-xs text-destructive">{errors.email?.message}</p>
          </ShowIf>
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="photo">Profile Photo (optional)</Label>
          <input ref={fileInputRef} type="file" accept="image/*" onChange={handlePhotoChange} className="hidden" id="photo-input" />

          {photoPreview ? (
            <div className="space-y-2">
              <div className="relative ">
                <BaseImage
                  src={photoPreview}
                  alt="Profile preview"
                  className="h-32 w-32 rounded-2xl bg-muted ring-1 ring-zinc-200/60 dark:ring-white/[0.04]"
                />
              </div>
               <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="mt-3 rounded-full bg-primary/10 px-3 py-2 text-[12px] font-medium text-primary transition-colors hover:bg-primary/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
              >
                Change photo
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-muted/50 px-4 py-6 ring-1 ring-dashed ring-zinc-300/70 transition-colors hover:bg-primary/5 hover:ring-primary/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 dark:ring-white/[0.08]"
            >
              <Icon icon="solar:cloud-upload-linear" className="h-5 w-5 text-muted-foreground" />
              <span className="text-sm font-medium text-muted-foreground">Upload photo</span>
            </button>
          )}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="password">Password</Label>
          <div className="relative">
            <AuthInput
              id="password"
              type={showPassword ? "text" : "password"}
              placeholder="Min. 6 characters"
              {...register("password")}
            />
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
            >
              <Icon icon={showPassword ? "solar:eye-closed-linear" : "solar:eye-linear"} className="h-4 w-4" />
            </button>
          </div>
          <ShowIf condition={!!errors.password}>
            <p className="text-xs text-destructive">{errors.password?.message}</p>
          </ShowIf>
        </div>

        <Button type="submit" className="w-full rounded-full text-white focus-visible:ring-2 focus-visible:ring-primary/50" size="lg" loading={registerLoading}>
          Create account
        </Button>
      </form>


      <div className="text-center space-y-1">
      <p className="text-center text-[11px] text-muted-foreground">
        By creating an account you agree to our <span className="underline">Terms</span> and{" "}
        <span className="underline">Privacy Policy</span>
      </p>
        <p className="text-sm text-muted-foreground">
          Already have an account?{" "}
          <button
            type="button"
            onClick={() => goTo("sign-in", { transition: "slide-right" })}
            className="rounded-sm font-medium text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
          >
            Sign in
          </button>
        </p>
      </div>
    </div>
  );
}
