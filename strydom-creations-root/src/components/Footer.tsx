import Image from "next/image";
import Link from "next/link";
import { BUSINESS } from "@/lib/config";
import { generalEnquiryMessage, buildWhatsAppUrl } from "@/lib/whatsapp";

export function Footer() {
  const wa = buildWhatsAppUrl(generalEnquiryMessage());

  return (
    <footer className="mt-auto border-t border-[#e6ddc4] bg-[#f5f0e1]">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-3">
        <div>
          <Image
            src="/images/logo.png"
            alt="Strydom Book Creations (Pty) Ltd — Creating Stories. Preserving Memories. Inspiring Minds."
            width={1068}
            height={1170}
            className="h-32 w-auto sm:h-36"
          />
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-[#51627d]">
            {BUSINESS.tagline}. Made with care in {BUSINESS.location}.
          </p>
          <p className="mt-1 max-w-xs text-sm leading-relaxed text-[#51627d]">
            All books available in Afrikaans and English.
          </p>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#b07c24]">Explore</p>
          <ul className="mt-3 space-y-2 text-sm text-[#1d3a6e]">
            <li>
              <Link href="/#products" className="hover:text-[#1d3a6e]">
                Our products
              </Link>
            </li>
            <li>
              <Link href="/shop/adventure" className="hover:text-[#1d3a6e]">
                Create a storybook
              </Link>
            </li>
            <li>
              <Link href="/shop/occasions" className="hover:text-[#1d3a6e]">
                Occasion books
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-[#1d3a6e]">
                Our story
              </Link>
            </li>
            <li>
              <Link href="/faq" className="hover:text-[#1d3a6e]">
                FAQ
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-[#1d3a6e]">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#b07c24]">Say hello</p>
          <ul className="mt-3 space-y-2 text-sm text-[#1d3a6e]">
            <li>
              <a href={`mailto:${BUSINESS.email}`} className="hover:text-[#1d3a6e]">
                {BUSINESS.email}
              </a>
            </li>
            <li>
              <a href={wa} target="_blank" rel="noreferrer" className="hover:text-[#1d3a6e]">
                WhatsApp {BUSINESS.phoneDisplay}
              </a>
            </li>
            <li className="text-[#51627d]">{BUSINESS.location}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-[#e6ddc4] px-4 py-6 text-center">
        <p className="font-display text-base font-semibold text-[#1d3a6e]">
          Thank you for your support 🤍
        </p>
        <p className="mt-2 text-xs text-[#8593a8]">
          © {new Date().getFullYear()} {BUSINESS.name}. Handmade with love in South Africa.
        </p>
      </div>
    </footer>
  );
}
