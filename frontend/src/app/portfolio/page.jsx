import Image from "next/image";
import Link from "next/link";
import SectionHeader from "@/components/SectionHeader";
import { portfolio } from "@/data/siteContent";

export const metadata = {
  title: "Portfolio | Outpro India",
  description: "View Outpro India case studies and portfolio outcomes."
};

export default function PortfolioPage() {
  return (
    <section className="section-padding">
      <div className="container-shell">
        <SectionHeader
          eyebrow="Case Studies"
          title="Proof-backed delivery across multiple industries"
          description="Explore project outcomes and KPI improvements achieved through strategic execution."
        />
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {portfolio.map((item) => (
            <article key={item.slug} className="overflow-hidden rounded-2xl bg-white shadow-premium">
              <div className="relative h-56">
                <Image src={item.cover} alt={item.title} fill className="object-cover" />
              </div>
              <div className="p-5">
                <h3 className="text-xl font-semibold text-brand-dark">{item.title}</h3>
                <p className="mt-2 text-sm text-slate-600">{item.category}</p>
                <p className="mt-3 text-sm font-medium text-brand-primary">{item.result}</p>
                <Link href={`/portfolio/${item.slug}`} className="mt-4 inline-block font-semibold text-slate-900">
                  View Case Study
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
