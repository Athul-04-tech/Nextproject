"use client";

import { Menu, Phone, X } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { Button } from "@/components/ui/Button";

const navLinks = [
  { href: "#services", label: "Services" },
  { href: "#industries", label: "Industries" },
  { href: "#process", label: "Process" },
  { href: "#quote-form", label: "Contact" }
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-gray-100 bg-white shadow-sm">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#" aria-label="Creatus Technologies home" className="flex items-center">
          <Image
            src="/images/logo.png"
            alt="Creatus Technologies logo"
            width={256}
            height={48}
            className="h-12 w-auto"
            priority
          />
        </a>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary navigation">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="text-sm font-semibold text-brand-dark hover:text-brand-teal">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-5 lg:flex">
          <a
            href="#quote-form"
            className="inline-flex items-center gap-2 rounded-lg border border-gray-200 px-4 py-3 text-sm font-bold text-brand-dark transition-colors hover:border-brand-teal hover:text-brand-teal"
            aria-label="Contact Creatus Technologies"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            Call Us
          </a>
          <Button href="#quote-form">Request a Quote</Button>
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-gray-200 text-brand-dark lg:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
        >
          {open ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
        </button>
      </div>

      {open ? (
        <nav className="border-t border-gray-100 bg-white px-4 py-5 shadow-sm lg:hidden" aria-label="Mobile navigation">
          <div className="mx-auto flex max-w-7xl flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-base font-semibold text-brand-dark"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#quote-form"
              className="inline-flex items-center gap-2 text-sm font-semibold text-brand-dark"
              onClick={() => setOpen(false)}
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              Call Us
            </a>
            <Button href="#quote-form" className="w-full" onClick={() => setOpen(false)}>
              Request a Quote
            </Button>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
