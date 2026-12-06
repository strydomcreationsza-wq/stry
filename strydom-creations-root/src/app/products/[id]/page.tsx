import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ImageIcon, FileDown, Sparkles, Languages } from "lucide-react";
import { ALL_PRODUCT_PAGES, getProductPage } from "@/lib/products";
import { buildWhatsAppUrl, productEnquiryMessage } from "@/lib/whatsapp";
import { WhatsAppButton } from "@/components/WhatsAppButton";

type Props = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return ALL_PRODUCT_PAGES.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const page = getProductPage(id);
  if (!page) return { title: "Product not found" };
  return { title: page.name, description: page.blurb };
}

const mockupCardClass =
  "group block overflow-hidden rounded-3xl border border-[#e6ddc4] bg-white shadow-[0_10px_30px_rgba(18,35,61,0.05)] transition hover:-translate-y-0.5 hover:shadow-[0_16px_40px_rgba(18,35,61,0.12)]";

export default async function CatalogueProductPage({ params }: Props) {
  const { id } = await params;
  const page = getProductPage(id);
  if (!page) notFound();

  const waMessage = productEnquiryMessage(page.name);
  const waHref = buildWhatsAppUrl(waMessage);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <Link
        href="/#products"
        className="text-sm font-medium text-[#b07c24] hover:text-[#1d3a6e]"
      >
        ← All our products
      </Link>
      <p className="mt-4 text-xs font-semibold uppercase tracking-[0.14em] text-[#b07c24]">
        {page.categoryName}
      </p>
      <h1 className="mt-2 font-display text-3xl font-semibold text-[#12233d] sm:text-4xl">
        {page.name}
      </h1>
      <p className="mt-3 max-w-2xl text-[#51627d]">{page.blurb}</p>
      {page.priceNote && (
        <p className="mt-4 inline-flex rounded-full bg-[#f5f0e1] px-4 py-1.5 text-sm font-semibold text-[#1d3a6e]">
          {page.priceNote}
        </p>
      )}
      <p className="mt-3 flex items-center gap-1.5 text-sm font-medium text-[#51627d]">
        <Languages className="h-4 w-4 text-[#b07c24]" strokeWidth={1.75} />
        Available in Afrikaans and English
      </p>

      {page.images.length > 0 ? (
        <div className="mt-10 grid items-start gap-5 sm:grid-cols-2">
          {page.images.map((img) =>
            page.kind === "checkout" ? (
              <Link key={img.src} href={page.ctaHref!} className={mockupCardClass}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  className="block h-auto w-full transition duration-500 group-hover:scale-[1.02]"
                />
              </Link>
            ) : (
              <a
                key={img.src}
                href={waHref}
                target="_blank"
                rel="noreferrer"
                className={mockupCardClass}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  className="block h-auto w-full transition duration-500 group-hover:scale-[1.02]"
                />
              </a>
            ),
          )}
        </div>
      ) : page.comingSoon ? (
        <div className="mt-10 flex flex-col items-center gap-4 rounded-3xl border border-[#e6ddc4] bg-[#f5f0e1] px-6 py-14 text-center shadow-[0_10px_30px_rgba(18,35,61,0.05)]">
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-[#b07c24] shadow-sm">
            <Sparkles className="h-7 w-7" strokeWidth={1.5} />
          </span>
          <p className="font-display text-2xl font-semibold text-[#12233d] sm:text-3xl">
            Coming soon
          </p>
          <p className="max-w-md text-sm leading-relaxed text-[#51627d]">
            We&apos;re still putting this collection together. Want to be the first to know
            when it launches? Send us a WhatsApp below and we&apos;ll message you the moment
            it&apos;s ready.
          </p>
        </div>
      ) : (
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="flex aspect-[4/3] flex-col items-center justify-center gap-3 rounded-3xl border-2 border-dashed border-[#d9ceac] bg-[#fdfcf7] text-[#b07c24]"
            >
              <ImageIcon className="h-8 w-8" strokeWidth={1.5} />
              <p className="text-sm font-medium">Photos coming soon</p>
            </div>
          ))}
        </div>
      )}

      <div className="mt-10 rounded-3xl border border-[#e6ddc4] bg-white p-6 shadow-[0_10px_30px_rgba(18,35,61,0.05)] sm:p-8">
        <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
          {page.kind === "checkout" ? (
            <>
              <div>
                <h2 className="font-display text-xl font-semibold text-[#12233d]">
                  Ready to order?
                </h2>
                <p className="mt-1 max-w-md text-sm leading-relaxed text-[#51627d]">
                  Order online in a few minutes — pay by EFT and we&apos;ll email your invoice
                  and next steps.
                </p>
              </div>
              <Link
                href={page.ctaHref!}
                className="shrink-0 rounded-full bg-[#1d3a6e] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#14294a]"
              >
                {page.ctaLabel ?? "Start your order"}
              </Link>
            </>
          ) : (
            <>
              <div>
                <h2 className="font-display text-xl font-semibold text-[#12233d]">
                  Order or ask a question
                </h2>
                <p className="mt-1 max-w-md text-sm leading-relaxed text-[#51627d]">
                  Send us a WhatsApp and we&apos;ll reply with prices, options and how to order.
                </p>
              </div>
              <div className="flex shrink-0 flex-col items-stretch gap-3 sm:items-end">
                <WhatsAppButton message={waMessage} label="Chat to us on WhatsApp" />
                {page.catalogueHref && (
                  <Link
                    href={page.catalogueHref}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#1d3a6e] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#14294a]"
                  >
                    {page.catalogueLabel ?? "View full catalogue"}
                  </Link>
                )}
                {page.pdfHref && (
                  <a
                    href={page.pdfHref}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-[#d9ceac] bg-white px-6 py-3 text-sm font-semibold text-[#1d3a6e] transition hover:bg-[#f6f2e2]"
                  >
                    <FileDown className="h-4 w-4" />
                    {page.pdfLabel ?? "Download catalogue (PDF)"}
                  </a>
                )}
              </div>
            </>
          )}
        </div>
      </div>

      <p className="mx-auto mt-8 max-w-xl text-center text-xs leading-relaxed text-[#8593a8]">
        All books are made to order. Prices are starting prices and may vary according to design,
        page count and customisation.
      </p>
    </div>
  );
}
