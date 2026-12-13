"use client";

import { useCallback } from "react";
import { Icon } from "@iconify/react";
import { Button } from "@/components/ui/button";
import { InfiniteScroll, type FetchPage } from "@/components/rest-os-ui/infinite-scroll";
import { useLazyGetMyTabContentQuery } from "@/redux/featureApi/profileApi";
import { ProfileGridSkeleton } from "../skeletons/ProfileGridSkeleton";
import { BlogTabCard } from "./tab-cards/BlogTabCard";
import { SavedTabCard } from "./tab-cards/SavedTabCard";
import { OrderTabCard } from "./tab-cards/OrderTabCard";
import { CommentTabCard } from "./tab-cards/CommentTabCard";
import type {
  BlogItem,
  CommentItem,
  OrderItem,
  ProfileTabKey,
  SavedItem,
} from "../types";

type Props = { tab: ProfileTabKey };

const PAGE_SIZE = 12;

const EMPTY_COPY: Record<ProfileTabKey, { title: string; message: string; icon: string }> = {
  blogs: { title: "No publications yet", message: "Write your first blog to see it here.", icon: "solar:gallery-wide-linear" },
  saved: { title: "Nothing saved", message: "Tap the bookmark on any blog to save it here.", icon: "solar:bookmark-linear" },
  orders: { title: "No orders yet", message: "Your purchase history will appear here.", icon: "solar:bag-3-linear" },
  comments: { title: "No comments yet", message: "Join the conversation on any blog to see your replies here.", icon: "solar:chat-round-line-linear" },
};

type TabPage = { items?: unknown[]; meta?: { page?: number; limit?: number; total?: number } };

export function ProfileTabContent({ tab }: Props) {
  const [triggerContent] = useLazyGetMyTabContentQuery();
  const fetchPage: FetchPage<unknown> = useCallback(async (page) => {
    const response = await triggerContent({ tab, page, limit: PAGE_SIZE }).unwrap() as {
      data?: TabPage;
    };
    const payload = response?.data;
    const items = Array.isArray(payload?.items) ? payload.items : [];
    const total = payload?.meta?.total;
    return {
      items,
      hasMore: typeof total === "number"
        ? page * PAGE_SIZE < total
        : items.length === PAGE_SIZE,
    };
  }, [tab, triggerContent]);

  const copy = EMPTY_COPY[tab];
  return (
    <InfiniteScroll
      key={tab}
      fetchPage={fetchPage}
      observer={{ rootMargin: "240px" }}
      initialLoader={<ProfileGridSkeleton count={PAGE_SIZE} variant={gridVariantFor(tab)} />}
      loader={<ProfileGridSkeleton count={3} variant={gridVariantFor(tab)} />}
      empty={<EmptyState copy={copy} />}
      error={(retry) => (
        <div className="flex items-center justify-center gap-3 rounded-xl bg-silk-with-hover px-4 py-4 text-sm text-muted-foreground">
          <span>Couldn&apos;t load more items.</span>
          <Button type="button" size="sm" variant="ghost" onClick={retry} className="bg-silk-with-hover">Retry</Button>
        </div>
      )}
      endMessage={<p className="py-3 text-center text-xs text-muted-foreground">You&apos;ve reached the end.</p>}
      className="space-y-3"
    >
      {({ items }) => items.length > 0 ? <TabGrid tab={tab} items={items} /> : null}
    </InfiniteScroll>
  );
}

function EmptyState({ copy }: { copy: (typeof EMPTY_COPY)[ProfileTabKey] }) {
  return (
    <div className="flex min-h-[190px] flex-col items-center justify-center rounded-xl bg-silk-with-hover px-6 py-10 text-center">
      <span className="mb-2.5 inline-flex size-10 items-center justify-center rounded-full bg-primary/10 text-primary">
        <Icon icon={copy.icon} className="size-5" />
      </span>
      <h3 className="text-sm font-semibold text-foreground">{copy.title}</h3>
      <p className="mx-auto mt-0.5 max-w-sm text-xs text-muted-foreground">{copy.message}</p>
    </div>
  );
}

function gridVariantFor(tab: ProfileTabKey): "tiles" | "rows" {
  return tab === "blogs" || tab === "saved" ? "tiles" : "rows";
}

function TabGrid({ tab, items }: { tab: ProfileTabKey; items: unknown[] }) {
  if (tab === "blogs") {
    return <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-2.5 lg:grid-cols-4">{(items as BlogItem[]).map((blog) => <BlogTabCard key={blog?._id} blog={blog} />)}</div>;
  }
  if (tab === "saved") {
    return <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-2.5 lg:grid-cols-4">{(items as SavedItem[]).map((item) => <SavedTabCard key={item?._id} item={item} />)}</div>;
  }
  if (tab === "orders") {
    return <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">{(items as OrderItem[]).map((order) => <OrderTabCard key={order?._id} order={order} />)}</div>;
  }
  return <div className="grid grid-cols-1 gap-2.5 lg:grid-cols-2">{(items as CommentItem[]).map((comment) => <CommentTabCard key={comment?._id} item={comment} />)}</div>;
}
