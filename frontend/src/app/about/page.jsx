import Image from "next/image";
import SectionHeader from "@/components/SectionHeader";
import { leadership } from "@/data/siteContent";

export const metadata = {
  title: "About | Outpro India",
  description: "Learn about Outpro India mission, vision, values, and leadership."
};

export default function AboutPage() {
  return (
    <section className="section-padding">
      <div className="container-shell space-y-14">
        <SectionHeader
          eyebrow="About Outpro India"
          title="Built to deliver trust, velocity, and sustainable growth"
          description="We combine strategic thinking with delivery excellence to help businesses scale with confidence."
        />

        <div className="grid gap-8 rounded-2xl bg-white p-8 shadow-premium md:grid-cols-3">
          <div>
            <h3 className="text-lg font-semibold text-brand-dark">Mission</h3>
            <p className="mt-3 text-slate-600">Empower businesses with premium digital infrastructure that drives measurable outcomes.</p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-brand-dark">Vision</h3>
            <p className="mt-3 text-slate-600">Become India’s most trusted strategic growth partner for modern enterprises.</p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-brand-dark">Values</h3>
            <p className="mt-3 text-slate-600">Clarity, integrity, accountability, and relentless execution excellence.</p>
          </div>
        </div>

        <div>
          <h3 className="text-2xl font-semibold text-brand-dark">Leadership</h3>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {leadership.map((member) => (
              <article key={member.name} className="overflow-hidden rounded-2xl bg-white shadow-premium">
                <div className="relative h-72">
                  <Image src={member.image} alt={member.name} fill className="object-cover" />
                </div>
                <div className="p-5">
                  <h4 className="font-semibold">{member.name}</h4>
                  <p className="text-sm text-slate-600">{member.role}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
