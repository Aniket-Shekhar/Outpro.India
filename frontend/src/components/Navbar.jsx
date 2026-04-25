"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/testimonials", label: "Testimonials" },
  { href: "/contact", label: "Contact" },
  { href: "/admin", label: "Admin" }
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="container-shell flex items-center justify-between py-4">
        <Link href="/" className="text-xl font-semibold tracking-tight text-brand-dark">
          Outpro India
        </Link>
        <nav className="hidden items-center gap-6 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm font-medium transition ${
                pathname === link.href ? "text-brand-primary" : "text-slate-600 hover:text-slate-900"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <button
          onClick={() => setOpen((value) => !value)}
          className="rounded-md border border-slate-300 px-3 py-2 text-sm md:hidden"
          aria-label="Toggle menu"
        >
          Menu
        </button>
        <Link
          href="/contact"
          className="hidden rounded-full bg-brand-primary px-5 py-2 text-sm font-semibold text-white transition hover:bg-blue-700 md:inline-block"
        >
          Get Quote
        </Link>
      </div>
      {open ? (
        <nav className="container-shell flex flex-col gap-4 pb-4 md:hidden">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className={`text-sm font-medium ${pathname === link.href ? "text-brand-primary" : "text-slate-700"}`}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      ) : null}
    </header>
  );
}
