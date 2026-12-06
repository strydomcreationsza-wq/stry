"use client";

import Link from "next/link";
import { useState } from "react";
import {
  BookOpen,
  Palette,
  Gift,
  NotebookPen,
  BookMarked,
  Camera,
  Blocks,
  ChevronDown,
  ArrowRight,
} from "lucide-react";
import { PRODUCT_CATEGORIES } from "@/lib/products";

const ICONS: Record<string, typeof BookOpen> = {
  "story-books": BookOpen,
  "colour-activity": Palette,
  "special-occasion": Gift,
  "journals-notebooks": NotebookPen,
  "non-custom-stories": BookMarked,
  "photo-books": Camera,
  softplay: Blocks,
};

export function ProductAccordion() {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <div className="grid items-start gap-4 sm:grid-cols-2">
      {PRODUCT_CATEGORIES.map((cat, index) => {
        const Icon = ICONS[cat.id] ?? BookOpen;

        if (cat.standalone) {
          const page = cat.subs[0];
          return (
            <Link
              key={cat.id}
              href={`/products/${page.id}`}
              className="group flex items-center gap-4 rounded-3xl border border-[#e6ddc4] bg-white p-5 shadow-[0_10px_30px_rgba(18,35,61,0.05)] transition hover:-translate-y-0.5 hover:border-[#cfc298] hover:shadow-[0_16px_40px_rgba(18,35,61,0.1)]"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#eef2f9] text-[#1d3a6e]">
                <Icon className="h-5 w-5" strokeWidth={1.75} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-display text-lg font-semibold text-[#12233d]">
                  {index + 1}. {cat.name}
                </span>
                <span className="mt-0.5 block text-sm text-[#51627d]">{cat.blurb}</span>
                {page.priceNote && (
                  <span className="mt-1 block text-xs font-semibold text-[#1d3a6e]">
                    {page.priceNote}
                  </span>
                )}
              </span>
              <ArrowRight className="h-5 w-5 shrink-0 text-[#1d3a6e] transition group-hover:translate-x-0.5" />
            </Link>
          );
        }

        const open = openId === cat.id;
        return (
          <div
            key={cat.id}
            className={`overflow-hidden rounded-3xl border bg-white shadow-[0_10px_30px_rgba(18,35,61,0.05)] transition ${
              open
                ? "border-[#cfc298] shadow-[0_16px_40px_rgba(18,35,61,0.1)]"
                : "border-[#e6ddc4]"
            }`}
          >
            <button
              type="button"
              aria-expanded={open}
              onClick={() => setOpenId(open ? null : cat.id)}
              className="flex w-full items-center gap-4 p-5 text-left"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#eef2f9] text-[#1d3a6e]">
                <Icon className="h-5 w-5" strokeWidth={1.75} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-display text-lg font-semibold text-[#12233d]">
                  {index + 1}. {cat.name}
                </span>
                <span className="mt-0.5 block text-sm text-[#51627d]">{cat.blurb}</span>
              </span>
              <ChevronDown
                className={`h-5 w-5 shrink-0 text-[#1d3a6e] transition-transform duration-300 ${
                  open ? "rotate-180" : ""
                }`}
              />
            </button>
            <div
              className={`grid transition-all duration-300 ease-out ${
                open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <ul className="min-h-0 overflow-hidden">
                {cat.subs.map((sub) => (
                  <li key={sub.id} className="border-t border-[#ece4cc]">
                    <Link
                      href={`/products/${sub.id}`}
                      className="group flex items-center justify-between gap-3 py-3.5 pl-[5.25rem] pr-5 transition hover:bg-[#faf7ec]"
                    >
                      <span className="min-w-0">
                        <span className="block text-sm font-semibold text-[#1d3a6e]">
                          {sub.name}
                        </span>
                        {sub.priceNote && (
                          <span className="mt-0.5 block text-xs font-semibold text-[#1d3a6e]">
                            {sub.priceNote}
                          </span>
                        )}
                      </span>
                      <ArrowRight className="h-4 w-4 shrink-0 text-[#1d3a6e] opacity-0 transition group-hover:translate-x-0.5 group-hover:opacity-100" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        );
      })}
    </div>
  );
}
