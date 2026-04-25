import SectionHeader from "@/components/SectionHeader";
import { testimonials } from "@/data/siteContent";

export const metadata = {
  title: "Testimonials | Outpro India",
  description: "See what clients say about Outpro India delivery and outcomes."
};

export default function TestimonialsPage() {
  return (
    <section className="section-padding">
      <div className="container-shell">
        <SectionHeader
          eyebrow="Client Voices"
          title="Long-term trust built on measurable outcomes"
          description="A snapshot of client experiences across strategic and execution engagements."
        />
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {testimonials.map((item) => (
            <article key={item.name} className="rounded-2xl bg-white p-7 shadow-premium">
              <p className="text-slate-700">{item.quote}</p>
              <p className="mt-4 font-semibold text-brand-dark">{item.name}</p>
              <p className="text-sm text-slate-600">{item.role}</p>
              {item.type === "video" ? (
                <div className="mt-5 aspect-video overflow-hidden rounded-xl">
                  <iframe
                    src={item.videoUrl}
                    title={`${item.name} testimonial`}
                    loading="lazy"
                    className="h-full w-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  />
                </div>
              ) : null}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
