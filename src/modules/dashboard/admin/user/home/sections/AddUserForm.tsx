"use client";

import { Icon } from "@iconify/react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { ShowIf } from "@/components/common/ShowIf";
import { AuthInput } from "@/modules/auth/components/AuthInput";
import { BaseImage } from "@/components/rest-os-ui/images/BaseImage";

import { useMultipageModalSelector } from "@/components/rest-os-ui/modal/multipage-modal/provider/MultipageModalContext";
import { useCreateUser, UseCreateUserCallbacks } from "../hooks/useCreateUser";

interface Props {
  /** Page id to navigate to after a successful create (inside MultipageModal). */
  successPageId?: string;
  /** Lifecycle hooks — parent splices the new user into its local list. */
  callbacks?: UseCreateUserCallbacks;
}

export function AddUserForm({ successPageId = "add-user-success", callbacks }: Props) {
  const { goTo } = useMultipageModalSelector();

  const {
    register,
    handleSubmit,
    errors,
    showPassword,
    setShowPassword,
    photoPreview,
    fileInputRef,
    handlePhotoChange,
    onSubmit,
    creating,
  } = useCreateUser({
    onCreated: callbacks?.onCreated,
    onSuccess: () => {
      callbacks?.onSuccess?.();
      goTo(successPageId);
    },
  });

  return (
    <div className="dash-card w-full overflow-hidden rounded-3xl">
      {/* Header */}
      <div className="flex flex-col items-center bg-muted/30 px-5 pt-8 pb-6">
        <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-muted">
          <Icon icon="solar:user-plus-rounded-bold-duotone" className="h-9 w-9 text-primary" />
        </div>
        <h2 className="text-2xl font-semibold tracking-tight text-foreground">
          Create New User
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Add a new member to your platform
        </p>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 px-5 py-6 sm:px-8 sm:py-7">
        {/* Name */}
        <div className="space-y-1.5">
          <Label htmlFor="name" className="text-sm font-medium text-gray-700 dark:text-gray-300">
            Full Name
          </Label>
          <AuthInput id="name" type="text" placeholder="John Doe" {...register("name")} />
          <ShowIf condition={!!errors.name}>
            <p className="flex items-center gap-1.5 text-xs text-red-500 mt-1">
              <Icon icon="solar:danger-circle-linear" className="h-3.5 w-3.5 flex-shrink-0" />
              {errors.name?.message}
            </p>
          </ShowIf>
        </div>

        {/* Email */}
        <div className="space-y-1.5">
          <Label htmlFor="email" className="text-sm font-medium text-gray-700 dark:text-gray-300">
            Email Address
          </Label>
          <AuthInput
            id="email"
            type="email"
            placeholder="john@example.com"
            {...register("email")}
          />
          <ShowIf condition={!!errors.email}>
            <p className="flex items-center gap-1.5 text-xs text-red-500 mt-1">
              <Icon icon="solar:danger-circle-linear" className="h-3.5 w-3.5 flex-shrink-0" />
              {errors.email?.message}
            </p>
          </ShowIf>
        </div>

        {/* Password */}
        <div className="space-y-1.5">
          <Label htmlFor="password" className="text-sm font-medium text-gray-700 dark:text-gray-300">
            Password
          </Label>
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
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              <Icon
                icon={showPassword ? "solar:eye-closed-linear" : "solar:eye-linear"}
                className="h-4 w-4"
              />
            </button>
          </div>
          <ShowIf condition={!!errors.password}>
            <p className="flex items-center gap-1.5 text-xs text-red-500 mt-1">
              <Icon icon="solar:danger-circle-linear" className="h-3.5 w-3.5 flex-shrink-0" />
              {errors.password?.message}
            </p>
          </ShowIf>
        </div>

        {/* Photo Upload */}
        <div className="space-y-1.5">
          <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">
            Profile Photo
          </Label>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handlePhotoChange}
            className="hidden"
          />

          {photoPreview ? (
            <div className="relative group w-full overflow-hidden rounded-xl bg-zinc-50 shadow-sm shadow-zinc-900/[0.035] dark:bg-white/[0.035] dark:shadow-black/15">
              <BaseImage
                src={photoPreview}
                alt="Profile preview"
                sizes="(min-width: 640px) 600px, 100vw"
                className="h-60 w-full rounded-xl bg-muted transition-transform group-hover:-translate-y-0.5"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="flex items-center gap-1.5 rounded-lg bg-background/90 px-3 py-1.5 text-xs font-medium text-foreground shadow-sm transition-colors hover:bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
                >
                  <Icon icon="solar:pen-linear" className="h-3.5 w-3.5" />
                  Change
                </button>
              </div>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="group flex w-full flex-col items-center justify-center gap-3 rounded-2xl bg-muted/45 py-8 transition-colors duration-200 hover:bg-muted/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-background transition-colors group-hover:bg-background/80">
                <Icon
                  icon="solar:cloud-upload-linear"
                  className="h-5 w-5 text-muted-foreground"
                />
              </div>
              <div className="text-center">
                <p className="text-sm font-medium text-foreground">
                  Click to upload photo
                </p>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  PNG, JPG up to 5MB
                </p>
              </div>
            </button>
          )}
        </div>

        {/* Submit */}
        <div className="pt-1">
          <Button
            type="submit"
            loading={creating}
            disabled={creating}
            className="h-11 w-full rounded-xl font-medium text-white transition-all duration-200 hover:opacity-90 focus-visible:ring-2 focus-visible:ring-primary/50"
            size="lg"
          >
            {!creating && (
              <Icon icon="solar:user-plus-rounded-linear" className="h-4 w-4 mr-2" />
            )}
            {creating ? "Creating user..." : "Create User"}
          </Button>
        </div>
      </form>
    </div>
  );
}
