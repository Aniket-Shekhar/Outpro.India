import Link from "next/link";
import SectionHeader from "@/components/SectionHeader";
import { services } from "@/data/siteContent";

export const metadata = {
  title: "Services | Outpro India",
  description: "Explore Outpro India services for branding, engineering, and growth."
};

export default function ServicesPage() {
  return (
    <section className="section-padding">
      <div className="container-shell">
        <SectionHeader
          eyebrow="Services"
          title="Growth-focused services designed for measurable business impact"
          description="Every service line is built to increase trust, improve funnel performance, and generate qualified pipeline."
        />
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {services.map((service) => (
            <article key={service.slug} className="rounded-2xl bg-white p-7 shadow-premium">
              <h3 className="text-xl font-semibold">{service.title}</h3>
              <p className="mt-3 text-slate-600">{service.short}</p>
              <ul className="mt-4 space-y-2 text-sm text-slate-600">
                {service.benefits.map((benefit) => (
                  <li key={benefit}>- {benefit}</li>
                ))}
              </ul>
              <Link href={`/services/${service.slug}`} className="mt-5 inline-block font-semibold text-brand-primary">
                View service details
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
