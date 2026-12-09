import { Icon } from "@iconify/react";
import { Card } from "@/components/ui/card";
import { PageHeader } from "@/modules/dashboard/shared/sections/PageHeader";

export default function Page() {
  return (
    <>
      <PageHeader title="Discounts & offers" description="Promotions, coupons, and seasonal deals." />
      <Card className="mx-auto flex max-w-2xl flex-col items-center gap-3 rounded-3xl bg-card p-8 text-center ring-1 ring-zinc-200/60 dark:ring-white/[0.04] sm:p-12">
        <span className="grid h-14 w-14 place-items-center rounded-2xl bg-primary/10">
          <Icon icon="solar:tag-price-bold-duotone" className="h-7 w-7 text-primary" />
        </span>
        <p className="text-base font-semibold">Promo engine coming soon</p>
        <p className="max-w-md text-sm text-muted-foreground">
          Configure percentage discounts, BOGO deals, and limited-time offers — all from one place.
        </p>
      </Card>
    </>
  );
}
