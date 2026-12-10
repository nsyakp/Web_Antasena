"use client";

import { useState } from "react";

export type ClientCategory = {
  id: "contractors" | "international" | "owners" | "government";
  label: string;
  names: string[];
};

export function ClientAccordion({ categories }: { categories: ClientCategory[] }) {
  const [open, setOpen] = useState<Set<string>>(new Set());

  const toggle = (id: string) => {
    setOpen((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <div className="divide-y divide-black/15 border-y border-black/15">
      {categories.map((category) => {
        const expanded = open.has(category.id);
        const panelId = `clients-${category.id}`;
        return (
          <section key={category.id}>
            <h3>
              <button
                type="button"
                aria-expanded={expanded}
                aria-controls={panelId}
                onClick={() => toggle(category.id)}
                className="flex w-full items-center justify-between py-5 text-left text-sm font-medium uppercase tracking-[0.16em] text-[#0F2C59] transition-colors hover:text-[#E87A1E]"
              >
                {category.label}
                <span className="text-2xl font-light text-[#E87A1E]" aria-hidden>{expanded ? "−" : "+"}</span>
              </button>
            </h3>
            {expanded && (
              <div id={panelId} className="grid gap-x-6 gap-y-3 pb-6 sm:grid-cols-2">
                {category.names.length > 0 ? category.names.map((name) => (
                  <p key={name} className="border-l-2 border-[#E87A1E] pl-3 text-sm text-[#666666]">{name}</p>
                )) : (
                  <p className="text-sm text-[#666666]">No client names have been published in this category.</p>
                )}
              </div>
            )}
          </section>
        );
      })}
    </div>
  );
}
