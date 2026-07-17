"use client";

import { useState } from "react";
import { ShoppingBag, Check } from "lucide-react";
import { useCart } from "@/lib/cart";
import type { Product } from "@/lib/data";

export default function AddToCartButton({ product }: { product: Product }) {
  const { add } = useCart();
  const [added, setAdded] = useState(false);

  return (
    <button
      onClick={() => {
        add({ id: product.id, name: product.name, price: product.price, emoji: product.emoji });
        setAdded(true);
        setTimeout(() => setAdded(false), 1500);
      }}
      className="inline-flex items-center gap-2 rounded-full bg-stone-900 px-8 py-3 text-sm font-semibold text-white transition hover:bg-stone-800"
    >
      {added ? (
        <>
          <Check className="h-4 w-4" /> Added to cart
        </>
      ) : (
        <>
          <ShoppingBag className="h-4 w-4" /> Add to cart
        </>
      )}
    </button>
  );
}
