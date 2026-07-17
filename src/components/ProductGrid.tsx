"use client";

import { useState } from "react";
import Link from "next/link";
import { ShoppingBag, Star } from "lucide-react";
import { categories, type Product } from "@/lib/data";
import { useCart } from "@/lib/cart";

export default function ProductGrid({ products }: { products: Product[] }) {
  const [active, setActive] = useState("all");
  const { add } = useCart();

  const filtered =
    active === "all" ? products : products.filter((p) => p.category === active);

  return (
    <div>
      <div className="mb-8 flex flex-wrap gap-2">
        {categories.map((c) => (
          <button
            key={c.slug}
            onClick={() => setActive(c.slug)}
            className={`rounded-full px-4 py-2 text-sm font-medium transition ${
              active === c.slug
                ? "bg-stone-900 text-white"
                : "bg-stone-100 text-stone-600 hover:bg-stone-200"
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((p) => (
          <div
            key={p.id}
            className="group flex flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white transition hover:shadow-lg"
          >
            <Link href={`/product/${p.id}`} className="block">
              <div className={`relative flex h-48 items-center justify-center bg-gradient-to-br ${p.gradient}`}>
                <span className="text-6xl transition group-hover:scale-110">
                  {p.emoji}
                </span>
                {p.badge && (
                  <span className="absolute left-3 top-3 rounded-full bg-stone-900 px-2.5 py-1 text-xs font-semibold text-white">
                    {p.badge}
                  </span>
                )}
              </div>
            </Link>
            <div className="flex flex-1 flex-col p-5">
              <div className="flex items-center justify-between">
                <Link href={`/product/${p.id}`} className="font-semibold text-stone-900 hover:underline">
                  {p.name}
                </Link>
                <span className="flex items-center gap-1 text-xs text-stone-500">
                  <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                  {p.rating}
                </span>
              </div>
              <p className="mt-1 text-sm capitalize text-stone-400">{p.category}</p>
              <div className="mt-4 flex items-center justify-between">
                <span className="text-lg font-bold text-stone-900">${p.price}</span>
                <button
                  onClick={() => add({ id: p.id, name: p.name, price: p.price, emoji: p.emoji })}
                  className="flex items-center gap-1.5 rounded-full bg-brand-500 px-3 py-2 text-xs font-semibold text-white transition hover:bg-brand-600"
                >
                  <ShoppingBag className="h-3.5 w-3.5" /> Add
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
