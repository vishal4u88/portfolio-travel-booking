import Link from "next/link";
import { Leaf, Hammer, Heart } from "lucide-react";

export const metadata = { title: "About — Voyage" };

export default function AboutPage() {
  return (
    <section className="mx-auto max-w-3xl px-5 py-20">
      <p className="text-sm font-semibold uppercase tracking-widest text-brand-500">
        Our story
      </p>
      <h1 className="mt-2 text-4xl font-bold text-stone-900">
        Travel, without the tabs.
      </h1>
      <p className="mt-6 text-lg leading-relaxed text-stone-600">
        Voyage began with a simple frustration: planning a trip meant juggling
        twenty browser tabs. We curate complete getaways — stay, transfers and
        experiences — so you can book the whole thing in one place.
      </p>
      <p className="mt-4 leading-relaxed text-stone-600">
        No hidden fees, no endless comparison. Just handpicked destinations and
        honest prices.
      </p>

      <div className="mt-12 grid gap-6 sm:grid-cols-3">
        {[
          { i: Leaf, t: "Curated trips", d: "Every destination is vetted for quality, value and experience." },
          { i: Hammer, t: "One-tap booking", d: "Stay, transfers and extras bundled into a single simple checkout." },
          { i: Heart, t: "Traveller-first", d: "Free cancellation and a best-price guarantee on every trip." },
        ].map((v) => (
          <div key={v.t} className="rounded-2xl border border-stone-200 bg-white p-6">
            <v.i className="h-8 w-8 text-brand-500" />
            <h3 className="mt-4 font-semibold text-stone-900">{v.t}</h3>
            <p className="mt-2 text-sm text-stone-500">{v.d}</p>
          </div>
        ))}
      </div>

      <div className="mt-12 text-center">
        <Link href="/shop" className="inline-flex rounded-full bg-stone-900 px-6 py-3 text-sm font-semibold text-white hover:bg-stone-800">
          Explore destinations
        </Link>
      </div>
    </section>
  );
}
