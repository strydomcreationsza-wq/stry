import type { Metadata } from "next";
import Link from "next/link";
import { FileDown } from "lucide-react";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { productEnquiryMessage } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Softplay Catalogue",
  description:
    "Browse the full softplay catalogue — soft play sets, ball pits, climbers and pieces for toddlers. Made to order.",
};

const PAGES = Array.from(
  { length: 15 },
  (_, i) => `/images/softplay-catalogue/page-${String(i + 1).padStart(2, "0")}.jpg`,
);

export default function SoftplayCataloguePage() {
  const waMessage = productEnquiryMessage("Softplay Sets");

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <Link
        href="/products/softplay"
        className="text-sm font-medium text-[#b07c24] hover:text-[#1d3a6e]"
      >
        ← Softplay Sets
      </Link>

      <div className="mt-4 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#b07c24]">
            Softplay Sets
          </p>
          <h1 className="mt-2 font-display text-3xl font-semibold text-[#12233d] sm:text-4xl">
            The full softplay catalogue
          </h1>
          <p className="mt-3 text-[#51627d]">
            Every set is made to order — browse the pages below, pick your favourite, then send us a
            WhatsApp with the set and price to order or check availability.
          </p>
        </div>
        <div className="flex shrink-0 flex-col items-stretch gap-3 sm:items-end">
          <WhatsAppButton message={waMessage} label="Order via WhatsApp" />
          <a
            href="/files/softplay-catalogue.pdf"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-[#d9ceac] bg-white px-6 py-3 text-sm font-semibold text-[#1d3a6e] transition hover:bg-[#f6f2e2]"
          >
            <FileDown className="h-4 w-4" />
            Download as PDF
          </a>
        </div>
      </div>

      <div className="mt-10 grid items-start gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {PAGES.map((src, i) => (
          <div
            key={src}
            className="overflow-hidden rounded-3xl border border-[#e6ddc4] bg-white shadow-[0_10px_30px_rgba(18,35,61,0.05)]"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={src}
              alt={`Softplay catalogue page ${i + 1}`}
              loading="lazy"
              className="block h-auto w-full"
            />
          </div>
        ))}
      </div>

      <p className="mx-auto mt-8 max-w-xl text-center text-xs leading-relaxed text-[#8593a8]">
        Prices as per catalogue. Ball-pit balls excluded where stated (&quot;Excl balls&quot;).
        Delivery or collection is arranged on WhatsApp when you order.
      </p>

      <div className="mt-10 rounded-3xl border border-[#e6ddc4] bg-white p-6 shadow-[0_10px_30px_rgba(18,35,61,0.05)] sm:p-8">
        <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-xl font-semibold text-[#12233d]">
              Found a set you love?
            </h2>
            <p className="mt-1 max-w-md text-sm leading-relaxed text-[#51627d]">
              Send us a WhatsApp with the set and its price — we&apos;ll confirm availability and
              arrange the rest.
            </p>
          </div>
          <WhatsAppButton message={waMessage} label="Chat to us on WhatsApp" className="shrink-0" />
        </div>
      </div>
    </div>
  );
}
