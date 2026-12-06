"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const nav = [
  { href: "/", label: "Home" },
  { href: "/#products", label: "Products" },
  { href: "/about", label: "About" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-cream-200/80 bg-[#fdfcf7]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-center gap-2">
          <Image
            src="/images/logo.png"
            alt="Strydom Book Creations — Learning, playing and growing together"
            width={653}
            height={374}
            priority
            className="h-11 w-auto sm:h-14"
          />
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-full px-4 py-2 text-sm font-medium text-[#1d3a6e] transition hover:bg-[#f4efdd] hover:text-[#12233d]"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/shop/adventure"
            className="ml-2 rounded-full bg-[#1d3a6e] px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-[#14294a]"
          >
            Create a book
          </Link>
        </nav>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#e8d5c8] text-[#1d3a6e] md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-[#eee6d2] bg-[#fdfcf7] px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-1">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-3 text-base font-medium text-[#1d3a6e] hover:bg-[#f4efdd]"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/shop/adventure"
              onClick={() => setOpen(false)}
              className="mt-2 rounded-xl bg-[#1d3a6e] px-3 py-3 text-center text-base font-semibold text-white"
            >
              Create a book
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
