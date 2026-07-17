import Link from "next/link";
import { notFound } from "next/navigation";
import { Star, ShoppingBag, ArrowLeft, Truck, RefreshCw, ShieldCheck } from "lucide-react";
import { getProduct, products } from "@/lib/data";
import AddToCartButton from "@/components/AddToCartButton";

export function generateStaticParams() {
  return products.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const p = getProduct(id);
  return { title: p ? `${p.name} — Voyage` : "Trip — Voyage" };
}

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = getProduct(id);
  if (!product) notFound();

  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 3);

  return (
    <section className="mx-auto max-w-6xl px-5 py-12">
      <Link href="/shop" className="inline-flex items-center gap-1 text-sm text-stone-500 hover:text-stone-900">
        <ArrowLeft className="h-4 w-4" /> Back to shop
      </Link>

      <div className="mt-6 grid gap-10 md:grid-cols-2">
        <div className={`flex h-80 items-center justify-center rounded-3xl bg-gradient-to-br ${product.gradient} sm:h-96`}>
          <span className="text-8xl">{product.emoji}</span>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-brand-500">
            {product.category}
          </p>
          <h1 className="mt-2 text-3xl font-bold text-stone-900">{product.name}</h1>
          <div className="mt-2 flex items-center gap-1 text-sm text-stone-500">
            <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
            {product.rating} · 120+ reviews
          </div>
          <p className="mt-5 text-stone-600">{product.description}</p>
          <p className="mt-6 text-3xl font-bold text-stone-900">${product.price}</p>

          <div className="mt-6">
            <AddToCartButton product={product} />
          </div>

          <div className="mt-8 grid grid-cols-3 gap-3 text-center text-xs text-stone-500">
            <span className="inline-flex flex-col items-center gap-1"><Truck className="h-5 w-5 text-brand-500" /> Free shipping &gt;$75</span>
            <span className="inline-flex flex-col items-center gap-1"><RefreshCw className="h-5 w-5 text-brand-500" /> 30-day returns</span>
            <span className="inline-flex flex-col items-center gap-1"><ShieldCheck className="h-5 w-5 text-brand-500" /> 2-yr warranty</span>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <div className="mt-16">
          <h2 className="mb-6 text-xl font-bold text-stone-900">You may also like</h2>
          <div className="grid gap-5 sm:grid-cols-3">
            {related.map((r) => (
              <Link key={r.id} href={`/product/${r.id}`} className="group rounded-2xl border border-stone-200 bg-white p-4 transition hover:shadow-md">
                <div className={`mb-3 flex h-32 items-center justify-center rounded-xl bg-gradient-to-br ${r.gradient}`}>
                  <span className="text-5xl">{r.emoji}</span>
                </div>
                <p className="font-semibold text-stone-900">{r.name}</p>
                <p className="text-sm text-stone-500">${r.price}</p>
              </Link>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
