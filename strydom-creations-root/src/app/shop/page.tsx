import type { Metadata } from "next";
import { ProductAccordion } from "@/components/ProductAccordion";

export const metadata: Metadata = {
  title: "Shop",
  description:
    "Browse all Strydom Creations products — personalised storybooks, occasion keepsakes, journals, photo books, colour-in books and softplay sets.",
};

export default function ShopPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <div className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#b07c24]">
          Die is ons produkte
        </p>
        <h1 className="mt-2 font-display text-4xl font-semibold text-[#12233d]">Our products</h1>
        <p className="mt-3 text-[#51627d]">
          Seven ranges, all handmade to order. Tap a category to see what&apos;s inside.
        </p>
        <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#f5f0e1] px-4 py-1.5 text-xs font-medium text-[#1d3a6e]">
          📦 Delivery in 7–10 working days after payment reflects
        </p>
      </div>

      <div className="mt-10">
        <ProductAccordion />
      </div>

      <p className="mx-auto mt-8 max-w-xl text-center text-xs leading-relaxed text-[#8593a8]">
        All books are made to order. Prices are starting prices and may vary according to design,
        page count and customisation.
      </p>
    </div>
  );
}
