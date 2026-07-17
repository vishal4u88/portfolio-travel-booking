import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Hero from "@/components/Hero";
import ProductGrid from "@/components/ProductGrid";
import Newsletter from "@/components/Newsletter";
import { products } from "@/lib/data";

export default function Home() {
  const featured = products.filter((p) => p.badge).slice(0, 6);
  return (
    <>
      <Hero />
      <section className="mx-auto max-w-6xl px-5 py-20">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-brand-500">
              Featured
            </p>
            <h2 className="mt-2 text-3xl font-bold text-stone-900">
              Loved by Voyage travellers
            </h2>
          </div>
          <Link href="/shop" className="hidden items-center gap-1 text-sm font-semibold text-stone-700 hover:text-stone-900 sm:inline-flex">
            View all <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <ProductGrid products={featured} />
      </section>
      <Newsletter />
    </>
  );
}
