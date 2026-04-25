import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="container-shell grid gap-8 py-12 md:grid-cols-3">
        <div>
          <h3 className="text-lg font-semibold text-brand-dark">Outpro India</h3>
          <p className="mt-3 text-sm text-slate-600">
            Premium corporate growth partner delivering conversion-focused digital systems.
          </p>
        </div>
        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wide text-slate-500">Quick Links</h4>
          <div className="mt-3 flex flex-col gap-2 text-sm text-slate-600">
            <Link href="/services">Services</Link>
            <Link href="/portfolio">Case Studies</Link>
            <Link href="/testimonials">Testimonials</Link>
          </div>
        </div>
        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wide text-slate-500">Contact</h4>
          <p className="mt-3 text-sm text-slate-600">hello@outproindia.com</p>
          <p className="text-sm text-slate-600">+91 98765 43210</p>
        </div>
      </div>
    </footer>
  );
}
