"use client";

import { useState } from "react";
import { postNewsletter } from "@/lib/api";

export default function NewsletterForm() {
  const [status, setStatus] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    const email = new FormData(event.currentTarget).get("email");

    try {
      await postNewsletter({ email });
      setStatus("Subscribed successfully.");
      event.currentTarget.reset();
    } catch (error) {
      setStatus("Could not subscribe right now.");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-3 sm:flex-row">
      <input
        type="email"
        name="email"
        required
        placeholder="Enter your email"
        className="w-full rounded-xl border border-slate-300 px-4 py-3"
      />
      <button className="rounded-xl bg-brand-dark px-6 py-3 font-semibold text-white">Subscribe</button>
      {status ? <p className="text-sm text-slate-600">{status}</p> : null}
    </form>
  );
}
