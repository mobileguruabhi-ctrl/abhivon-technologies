
"use client";

import { useState, FormEvent } from "react";

export default function ContactForm() {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setStatus("");

    const form = e.currentTarget;
    const formData = new FormData(form);

    const payload = {
      name: formData.get("name"),
      email: formData.get("email"),
      phone: formData.get("phone"),
      message: formData.get("message"),
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Something went wrong.");
      }

      setStatus("Thank you! Your enquiry has been sent.");
      form.reset();
    } catch (error) {
      setStatus(
        error instanceof Error ? error.message : "Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <input
        name="name"
        type="text"
        placeholder="Your Name"
        required
        className="w-full rounded-xl border border-white/15 bg-white/5 p-4 text-white outline-none"
      />

      <input
        name="email"
        type="email"
        placeholder="Your Email"
        required
        className="w-full rounded-xl border border-white/15 bg-white/5 p-4 text-white outline-none"
      />

      <input
        name="phone"
        type="tel"
        placeholder="Phone Number"
        className="w-full rounded-xl border border-white/15 bg-white/5 p-4 text-white outline-none"
      />

      <textarea
        name="message"
        placeholder="Tell us about your project..."
        required
        rows={5}
        className="w-full rounded-xl border border-white/15 bg-white/5 p-4 text-white outline-none"
      />

      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-xl bg-purple-600 px-6 py-4 font-semibold text-white transition hover:bg-purple-700 disabled:opacity-50"
      >
        {loading ? "Sending..." : "Send Enquiry"}
      </button>

      {status && (
        <p role="status" className="text-sm text-purple-300">
          {status}
        </p>
      )}
    </form>
  );
}
