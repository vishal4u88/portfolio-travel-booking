import Link from "next/link";
import { ArrowRight, Truck, Leaf, Sparkles } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-brand-50 via-stone-50 to-sky-50">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-20 md:grid-cols-2">
        <div className="animate-fade-up">
          <p className="mb-3 inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-xs font-semibold text-brand-600 shadow-sm">
            <Sparkles className="h-3.5 w-3.5" /> Handpicked getaways
          </p>
          <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-stone-900 sm:text-5xl">
            Your next trip, <span className="text-brand-600">beautifully</span> simple.
          </h1>
          <p className="mt-5 max-w-md text-lg text-stone-600">
            Discover curated beach escapes, city breaks and mountain adventures —
            book the whole trip in a few taps.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/shop"
              className="group inline-flex items-center gap-2 rounded-full bg-stone-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-stone-800"
            >
              Explore destinations
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center rounded-full border border-stone-300 px-6 py-3 text-sm font-semibold text-stone-800 transition hover:border-stone-500"
            >
              How it works
            </Link>
          </div>
          <div className="mt-10 flex flex-wrap gap-6 text-sm text-stone-500">
            <span className="inline-flex items-center gap-2"><Truck className="h-4 w-4 text-brand-500" /> Free cancellation</span>
            <span className="inline-flex items-center gap-2"><Leaf className="h-4 w-4 text-brand-500" /> Best-price guarantee</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {[
            { e: "🏝️", g: "from-cyan-200 to-sky-100", t: "Beaches" },
            { e: "⛩️", g: "from-rose-200 to-pink-100", t: "Cities" },
            { e: "🏔️", g: "from-indigo-200 to-blue-100", t: "Mountains" },
            { e: "🌅", g: "from-orange-200 to-amber-100", t: "Islands" },
          ].map((c) => (
            <div key={c.t} className={`flex h-40 flex-col items-center justify-center rounded-3xl bg-gradient-to-br ${c.g}`}>
              <span className="text-5xl">{c.e}</span>
              <span className="mt-2 text-sm font-semibold text-stone-700">{c.t}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
