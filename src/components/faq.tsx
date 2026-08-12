"use client";

import { useState } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export default function Faq({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<string[]>([]);

  return (
    <Accordion value={open} onValueChange={setOpen} className="mx-auto max-w-3xl gap-3">
      {items.map((it, i) => (
        <AccordionItem key={i} value={`item-${i}`} className="glass card-hover mb-3 rounded-2xl px-5">
          <AccordionTrigger className="py-4 text-base font-semibold text-primary">
            {it.q}
          </AccordionTrigger>
          <AccordionContent className="text-muted-foreground">{it.a}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
