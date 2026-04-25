import Link from "next/link";
import Image from "next/image";
import SectionHeader from "@/components/SectionHeader";
import NewsletterForm from "@/components/NewsletterForm";
import { company, services, portfolio, testimonials } from "@/data/siteContent";

export default function HomePage() {
  return (
    <>
      <section className="section-padding bg-gradient-to-br from-brand-dark to-slate-900 text-white">
        <div className="container-shell grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-brand-accent">{company.tagline}</p>
            <h1 className="mt-4 text-4xl font-semibold leading-tight sm:text-5xl">{company.headline}</h1>
            <p className="mt-5 max-w-xl text-slate-200">{company.description}</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/contact" className="rounded-full bg-brand-primary px-6 py-3 font-semibold">
                Contact Us
              </Link>
              <Link href="/services" className="rounded-full border border-white/30 px-6 py-3 font-semibold">
                Explore Services
              </Link>
            </div>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {company.metrics.map((metric) => (
              <div key={metric.label} className="rounded-2xl bg-white/10 p-5 backdrop-blur">
                <p className="text-2xl font-semibold">{metric.value}</p>
                <p className="mt-2 text-sm text-slate-200">{metric.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-shell">
          <SectionHeader
            eyebrow="Services"
            title="Comprehensive growth solutions under one strategic partner"
            description="From strategy to execution, we build systems that increase trust, pipeline, and revenue."
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {services.map((service) => (
              <article key={service.slug} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-premium">
                <h3 className="text-xl font-semibold text-brand-dark">{service.title}</h3>
                <p className="mt-3 text-slate-600">{service.short}</p>
                <Link href={`/services/${service.slug}`} className="mt-4 inline-block text-sm font-semibold text-brand-primary">
                  Learn more
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-shell">
          <SectionHeader eyebrow="Featured Portfolio" title="Case studies that prove business outcomes" />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {portfolio.map((item) => (
              <article key={item.slug} className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
                <div className="relative h-52">
                  <Image src={item.cover} alt={item.title} fill className="object-cover" />
                </div>
                <div className="p-5">
                  <p className="text-sm font-semibold text-brand-primary">{item.category}</p>
                  <h3 className="mt-2 text-lg font-semibold">{item.title}</h3>
                  <p className="mt-3 text-sm text-slate-600">{item.result}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-shell grid gap-6 md:grid-cols-3">
          {testimonials.map((item) => (
            <article key={item.name} className="rounded-2xl bg-white p-6 shadow-premium">
              <p className="text-slate-700">{item.quote}</p>
              <p className="mt-4 text-sm font-semibold text-brand-dark">{item.name}</p>
              <p className="text-xs text-slate-500">{item.role}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section-padding bg-brand-muted">
        <div className="container-shell">
          <SectionHeader
            eyebrow="Stay Updated"
            title="Get growth insights and strategic updates"
            description="Subscribe to our newsletter for practical insights on branding, demand generation, and digital conversion."
          />
          <NewsletterForm />
        </div>
      </section>
    </>
  );
}
