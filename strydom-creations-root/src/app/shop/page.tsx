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
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#a07868]">
          Die is ons produkte
        </p>
        <h1 className="mt-2 font-display text-4xl font-semibold text-[#3d2c29]">Our products</h1>
        <p className="mt-3 text-[#7a5f56]">
          Seven ranges, all handmade to order. Tap a category to see what&apos;s inside.
        </p>
        <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#f7efe8] px-4 py-1.5 text-xs font-medium text-[#8b5a4a]">
          📦 Delivery in 7–10 working days after payment reflects
        </p>
      </div>

      <div className="mt-10">
        <ProductAccordion />
      </div>

      <p className="mx-auto mt-8 max-w-xl text-center text-xs leading-relaxed text-[#9a7f74]">
        All books are made to order. Prices are starting prices and may vary according to design,
        page count and customisation.
      </p>
    </div>
  );
}
