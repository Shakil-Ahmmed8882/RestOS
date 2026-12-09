"use client";

import { Icon } from "@iconify/react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { DataBoundary } from "@/components/rest-os-ui/layouts/wrapper/DataBoundary";
import { useUserDetails } from "./hooks/useUserDetails";
import { UserDetailsHeaderSection } from "./sections/UserDetailsHeaderSection";
import { UserSocialMediaSection } from "./sections/UserSocialMediaSection";
import { UserProductionsSection } from "./sections/UserProductionsSection";
import { UserDetailsHomeSkeleton } from "./skeletons/UserDetailsHomeSkeleton";

type Props = {
  userId: string;
};

export function UserDetailsHomeLayout(props: Props) {
  const { userId } = props;
  const router = useRouter();
  const { user, isLoading, error, refetch } = useUserDetails({ userId });

  return (
    <DataBoundary
      isLoading={isLoading}
      isError={error}
      onReset={() => refetch()}
      skeleton={<UserDetailsHomeSkeleton />}
    >
      {!user ? (
        <div className="space-y-4 rounded-3xl bg-card p-8 text-center ring-1 ring-zinc-200/60 dark:ring-white/[0.04] sm:p-10">
          <Icon
            icon="solar:user-cross-linear"
            className="h-12 w-12 mx-auto text-muted-foreground/60"
          />
          <div>
            <h3 className="text-lg font-semibold text-foreground">
              User not found
            </h3>
            <p className="text-sm text-muted-foreground mt-1">
              The user you&apos;re looking for doesn&apos;t exist or has been removed.
            </p>
          </div>
          <Button
            onClick={() => router.back()}
            variant="outline"
            className="rounded-full"
          >
            <Icon icon="solar:arrow-left-linear" className="h-4 w-4 mr-1.5" />
            Go back
          </Button>
        </div>
      ) : (
        <div className="space-y-4 sm:space-y-6">
          <UserDetailsHeaderSection user={user} />
          <UserSocialMediaSection socialMedia={user?.socialMedia} />
          <UserProductionsSection user={user} />
        </div>
      )}
    </DataBoundary>
  );
}
