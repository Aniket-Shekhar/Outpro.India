import Link from "next/link";
import { notFound } from "next/navigation";
import { services } from "@/data/siteContent";

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export default function ServiceDetailPage({ params }) {
  const service = services.find((item) => item.slug === params.slug);
  if (!service) notFound();

  return (
    <section className="section-padding">
      <div className="container-shell">
        <p className="text-sm font-semibold uppercase tracking-wide text-brand-primary">Service Detail</p>
        <h1 className="mt-3 text-4xl font-semibold text-brand-dark">{service.title}</h1>
        <p className="mt-5 max-w-3xl text-slate-600">
          {service.short} We customize delivery frameworks based on your business model, buying cycle, and revenue targets.
        </p>
        <div className="mt-8 rounded-2xl bg-white p-8 shadow-premium">
          <h2 className="text-xl font-semibold">Key Benefits</h2>
          <ul className="mt-4 space-y-2 text-slate-600">
            {service.benefits.map((benefit) => (
              <li key={benefit}>- {benefit}</li>
            ))}
          </ul>
          <Link href="/contact" className="mt-6 inline-block rounded-full bg-brand-primary px-6 py-3 font-semibold text-white">
            Get a Quote
          </Link>
        </div>
      </div>
    </section>
  );
}
