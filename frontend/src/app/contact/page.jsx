import SectionHeader from "@/components/SectionHeader";
import LeadForm from "@/components/LeadForm";

export const metadata = {
  title: "Contact | Outpro India",
  description: "Connect with Outpro India for strategy and growth execution."
};

export default function ContactPage() {
  return (
    <section className="section-padding">
      <div className="container-shell grid gap-10 lg:grid-cols-2 lg:items-start">
        <div>
          <SectionHeader
            eyebrow="Contact Us"
            title="Start a growth conversation with our team"
            description="Share your goals, challenges, and timelines. We will respond with a tailored plan."
          />
          <div className="mt-8 rounded-2xl bg-brand-dark p-6 text-white">
            <p className="font-semibold">Business Email</p>
            <p className="mt-1 text-slate-200">hello@outproindia.com</p>
            <p className="mt-4 font-semibold">Phone</p>
            <p className="mt-1 text-slate-200">+91 98765 43210</p>
          </div>
        </div>
        <LeadForm />
      </div>
    </section>
  );
}
