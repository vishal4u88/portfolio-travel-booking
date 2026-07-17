"use client";

import { useState } from "react";
import { Check } from "lucide-react";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  return (
    <section className="mx-auto my-20 max-w-6xl px-5">
      <div className="overflow-hidden rounded-3xl bg-stone-900 px-8 py-12 text-center sm:px-12">
        <h2 className="text-2xl font-bold text-white sm:text-3xl">
          Join the Voyage list
        </h2>
        <p className="mx-auto mt-3 max-w-md text-stone-300">
          Be first to new destinations, flash sales and travel tips. No noise.
        </p>
        {done ? (
          <p className="mt-6 inline-flex items-center gap-2 rounded-full bg-emerald-500/20 px-4 py-2 text-sm font-semibold text-emerald-300">
            <Check className="h-4 w-4" /> You&apos;re on the list — thank you!
          </p>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (email.includes("@")) setDone(true);
            }}
            className="mx-auto mt-6 flex max-w-md flex-col gap-3 sm:flex-row"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="flex-1 rounded-full border border-stone-700 bg-stone-800 px-4 py-3 text-sm text-white placeholder-stone-500 outline-none focus:border-brand-400"
            />
            <button
              type="submit"
              className="rounded-full bg-brand-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-600"
            >
              Subscribe
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
