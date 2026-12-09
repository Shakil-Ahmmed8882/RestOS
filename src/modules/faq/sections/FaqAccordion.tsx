"use client";

import { useState } from "react";
import { Icon } from "@iconify/react";

import { FAQ_ITEMS } from "@/modules/faq/data/faq.data";
import { Card } from "@/components/ui/card";
import { Accordion } from "radix-ui";

export function FaqAccordion() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="mx-auto max-w-3xl space-y-3">
      {FAQ_ITEMS.map((item, idx) => {
        const isOpen = open === idx;
        return (
          <Card key={item.question} className="overflow-hidden rounded-2xl bg-card ring-1 ring-zinc-200/60 shadow-none dark:ring-white/[0.04]">
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : idx)}
              className="flex w-full items-center justify-between gap-4 p-5 text-left transition-colors hover:bg-muted/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary/50"
            >
              <span className="font-medium">{item.question}</span>
              <Icon
                icon="solar:alt-arrow-down-linear"
                className={`h-5 w-5 shrink-0 text-muted-foreground transition-transform ${isOpen ? "rotate-180" : ""}`}
              />
            </button>
                <Accordion.Content forceMount className="overflow-hidden">
                  <p className="px-5 pb-5 text-sm leading-relaxed text-muted-foreground">{item.answer}</p>
                </Accordion.Content>
            
          </Card>
        );
      })}
    </div>
  );
}
