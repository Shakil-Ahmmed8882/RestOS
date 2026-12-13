"use client";

import { useCallback, useEffect, useState } from "react";
import { Icon } from "@iconify/react";
import { SideDrawer } from "@/components/rest-os-ui/drawer";
import { MultipageModal } from "@/components/rest-os-ui/modal/multipage-modal/MultipageModal";
import { CommentsProvider } from "../context/CommentsContext";
import { CommentsSection } from "./CommentsSection";

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  blogId: string | null;
  blogTitle?: string;
};

/**
 * Comments live in a side drawer by default. The header's expand control
 * lifts the *same* comments into the shared MultipageModal — a roomier,
 * centered surface, ClickUp-style.
 *
 * The two surfaces are mutually exclusive on screen: while the modal is
 * expanded the drawer's `open` flips to `false`, so it slides out smoothly
 * as the modal scales in (and slides back in when minimised). Both views
 * stay wrapped in ONE CommentsProvider, so the data, optimistic rows and
 * mutation state survive the morph untouched — only scroll position is
 * independent.
 *
 * Controls:
 * - Drawer "expand" (or pressing `F`)  → grow into the centered modal.
 * - Modal "minimise" (or `Esc` / backdrop) → collapse back to the drawer.
 * - Modal "close" (✕)                  → dismiss the whole surface.
 */
export function CommentsDrawer(props: Props) {
  const { open, onOpenChange, blogId, blogTitle } = props;
  const [expanded, setExpanded] = useState(false);

  const isOpen = open && Boolean(blogId);

  // Collapse the modal whenever the whole comments surface is dismissed,
  // so re-opening the drawer for another blog always starts in drawer view.
  const handleDrawerOpenChange = (next: boolean) => {
    if (!next) setExpanded(false);
    onOpenChange(next);
  };

  // Step back from the centered modal to the sidebar (keeps comments open).
  const collapseToDrawer = useCallback(() => setExpanded(false), []);

  // Hard-dismiss the entire surface from the modal.
  const closeEverything = useCallback(() => {
    setExpanded(false);
    onOpenChange(false);
  }, [onOpenChange]);

  // `F` toggles fullscreen ⇄ sidebar — ignored while the user is typing a
  // comment or holding a modifier, so it never hijacks normal input.
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key.toLowerCase() !== "f") return;
      const t = e.target as HTMLElement | null;
      if (
        t &&
        (t.tagName === "INPUT" ||
          t.tagName === "TEXTAREA" ||
          t.isContentEditable)
      ) {
        return;
      }
      e.preventDefault();
      setExpanded((v) => !v);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen]);

  if (!blogId) {
    return (
      <SideDrawer
        open={isOpen}
        onOpenChange={handleDrawerOpenChange}
        title="Comments"
        description={blogTitle}
        widthClass="max-w-lg"
      >
        {null}
      </SideDrawer>
    );
  }

  return (
    <CommentsProvider blogId={blogId}>
      {/* Sidebar view — hidden while expanded so it slides out as the modal
          grows in. Programmatically setting `open={false}` here only fires
          the exit animation; it never calls onOpenChange, so the surface
          stays "open" underneath. */}
      <SideDrawer
        open={isOpen && !expanded}
        onOpenChange={handleDrawerOpenChange}
        title="Comments"
        description={blogTitle}
        widthClass="max-w-lg"
        headerActions={
          <button
            type="button"
            onClick={() => setExpanded(true)}
            aria-label="Open comments in full view"
            title="Expand · F"
            className="flex h-9 w-9 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-zinc-100 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 dark:hover:bg-zinc-800"
          >
            <Icon icon="solar:maximize-square-3-linear" className="h-5 w-5" />
          </button>
        }
      >
        <div className="px-4 pb-6 pt-5 sm:px-6 sm:pb-8">
          <CommentsSection />
        </div>
      </SideDrawer>

      {/* Expanded view — centered, roomy "discussion window". */}
      <MultipageModal
        open={isOpen && expanded}
        onOpenChange={(next) => !next && collapseToDrawer()}
        initialPageId="comments-full"
      >
        <MultipageModal.Page id="comments-full" maxWidth="max-w-3xl">
          <div className="space-y-7">
            {/* Window header: post context on the left, window controls right */}
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-primary/80">
                  Discussion
                </p>
                {blogTitle && (
                  <h2 className="text-base sm:text-lg font-bold tracking-tight text-foreground truncate">
                    {blogTitle}
                  </h2>
                )}
              </div>

              <div className="flex items-center gap-1 flex-shrink-0">
                <button
                  type="button"
                  onClick={collapseToDrawer}
                  aria-label="Collapse to sidebar"
                  title="Collapse to sidebar · F"
                  className="flex h-9 w-9 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-zinc-100 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 dark:hover:bg-zinc-800"
                >
                  <Icon
                    icon="solar:minimize-square-3-linear"
                    className="h-5 w-5"
                  />
                </button>
                <button
                  type="button"
                  onClick={closeEverything}
                  aria-label="Close comments"
                  title="Close"
                  className="flex h-9 w-9 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-zinc-100 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 dark:hover:bg-zinc-800"
                >
                  <Icon icon="solar:close-circle-linear" className="h-5 w-5" />
                </button>
              </div>
            </div>

            <CommentsSection />
          </div>
        </MultipageModal.Page>
      </MultipageModal>
    </CommentsProvider>
  );
}
