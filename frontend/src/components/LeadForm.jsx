"use client";

import { useState } from "react";
import { postLead } from "@/lib/api";

export default function LeadForm() {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    setLoading(true);
    setMessage("");

    const formData = new FormData(event.currentTarget);
    const payload = {
      name: formData.get("name"),
      email: formData.get("email"),
      message: formData.get("message")
    };

    try {
      await postLead(payload);
      setMessage("Thanks! Our team will get back to you shortly.");
      event.currentTarget.reset();
    } catch (error) {
      setMessage("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-2xl bg-white p-6 shadow-premium sm:p-8">
      <h3 className="text-2xl font-semibold text-brand-dark">Let’s discuss your goals</h3>
      <div className="mt-6 grid gap-4">
        <input
          type="text"
          name="name"
          required
          placeholder="Your name"
          className="rounded-xl border border-slate-300 px-4 py-3 outline-none ring-brand-primary transition focus:ring"
        />
        <input
          type="email"
          name="email"
          required
          placeholder="Work email"
          className="rounded-xl border border-slate-300 px-4 py-3 outline-none ring-brand-primary transition focus:ring"
        />
        <textarea
          name="message"
          required
          rows={4}
          placeholder="Tell us about your requirement"
          className="rounded-xl border border-slate-300 px-4 py-3 outline-none ring-brand-primary transition focus:ring"
        />
      </div>
      <button
        type="submit"
        disabled={loading}
        className="mt-5 w-full rounded-xl bg-brand-primary px-5 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:opacity-70"
      >
        {loading ? "Submitting..." : "Submit Inquiry"}
      </button>
      {message ? <p className="mt-3 text-sm text-slate-600">{message}</p> : null}
    </form>
  );
}
