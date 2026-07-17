import ProductGrid from "@/components/ProductGrid";
import { products } from "@/lib/data";

export const metadata = { title: "Destinations — Voyage" };

export default function ShopPage() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-16">
      <div className="mb-10">
        <p className="text-sm font-semibold uppercase tracking-widest text-brand-500">
          Shop
        </p>
        <h1 className="mt-2 text-3xl font-bold text-stone-900 sm:text-4xl">
          Find your next adventure
        </h1>
        <p className="mt-3 max-w-2xl text-stone-500">
          {products.length} curated trips across beaches, cities, mountains and
          islands. Filter to find your perfect escape.
        </p>
      </div>
      <ProductGrid products={products} />
    </section>
  );
}
