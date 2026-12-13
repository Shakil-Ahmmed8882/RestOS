"use client";

import { Button } from "@/components/ui/button";
import { NoResultFoundWrapper } from "@/components/common/NoResultFoundWrapper";
import { InfiniteScroll } from "@/components/rest-os-ui/infinite-scroll";
import { SavedBlogCard } from "@/modules/dashboard/user/saved/sections/SavedBlogCard";
import { SavedFoodCard } from "@/modules/dashboard/user/saved/sections/SavedFoodCard";
import { SavedTombstoneCard } from "@/modules/dashboard/user/saved/sections/SavedTombstoneCard";
import { SavedGridSkeleton } from "@/modules/dashboard/user/saved/skeletons/SavedItemsSkeleton";
import { SavedFilterBar } from "@/modules/dashboard/user/saved/sections/SavedFilterBar";
import type { useMySaves } from "@/modules/dashboard/user/saved/hooks/useMySaves";

type Props = { saves: ReturnType<typeof useMySaves> };

export function SavedGrid({ saves }: Props) {
  const { tab, search, queryKey, fetchPage } = saves;
  const empty = tab === "blog"
    ? {
        title: search ? "No matching blogs" : "No saved blogs yet",
        description: search ? "Try a different search term." : "Tap the bookmark on any blog to add it here.",
      }
    : {
        title: search ? "No matching foods" : "No saved foods yet",
        description: search ? "Try a different search term." : "Tap the bookmark on any dish to add it here.",
      };

  return (
    <InfiniteScroll
      key={queryKey}
      fetchPage={fetchPage}
      observer={{ rootMargin: "240px" }}
      initialLoader={<SavedGridSkeleton />}
      loader={<SavedGridSkeleton />}
      error={(retry) => (
        <div className="dash-card flex items-center justify-center gap-3 rounded-2xl px-5 py-4 text-sm text-muted-foreground">
          <span>Couldn&apos;t load more saved items.</span>
          <Button type="button" size="sm" variant="ghost" onClick={retry} className="bg-silk-with-hover">Retry</Button>
        </div>
      )}
      empty={
        <div className="dash-card rounded-2xl px-5">
          <NoResultFoundWrapper data={[]} title={empty.title} description={empty.description}>
            <div />
          </NoResultFoundWrapper>
        </div>
      }
      endMessage={
        <p className="dash-card rounded-xl py-4 text-center text-xs text-muted-foreground">You&apos;ve reached the end.</p>
      }
      className="space-y-5"
    >
      {({ items }) => (
        <>
          <SavedFilterBar saves={saves} />
          {items.length > 0 && (
            <div className="grid grid-cols-1 items-stretch gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
              {items.map((row) => {
                if (!row?._id) return null;
                if (row.resourceDeleted || !row.resource) {
                  return <SavedTombstoneCard key={row._id} name={row.name ?? ""} type={row.type} itemId={row.itemId} />;
                }
                if (row.type === "blog") return <SavedBlogCard key={row._id} row={row} />;
                if (row.type === "food") return <SavedFoodCard key={row._id} row={row} />;
                return null;
              })}
            </div>
          )}
        </>
      )}
    </InfiniteScroll>
  );
}
