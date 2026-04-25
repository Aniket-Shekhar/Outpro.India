import { notFound } from "next/navigation";
import { portfolio } from "@/data/siteContent";

export function generateStaticParams() {
  return portfolio.map((item) => ({ slug: item.slug }));
}

export default function PortfolioDetailPage({ params }) {
  const project = portfolio.find((item) => item.slug === params.slug);
  if (!project) notFound();

  return (
    <section className="section-padding">
      <div className="container-shell">
        <p className="text-sm font-semibold uppercase tracking-wide text-brand-primary">{project.category}</p>
        <h1 className="mt-3 text-4xl font-semibold text-brand-dark">{project.title}</h1>
        <p className="mt-4 max-w-3xl text-slate-600">
          This engagement focused on lead quality, pipeline acceleration, and scalable digital infrastructure to sustain growth.
        </p>
        <div className="mt-8 rounded-2xl bg-white p-8 shadow-premium">
          <h2 className="text-xl font-semibold">Results Achieved</h2>
          <ul className="mt-4 space-y-2 text-slate-600">
            {project.kpis.map((kpi) => (
              <li key={kpi}>- {kpi}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
