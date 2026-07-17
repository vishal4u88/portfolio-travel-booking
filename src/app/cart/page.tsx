"use client";

import Link from "next/link";
import { Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import { useCart } from "@/lib/cart";

export default function CartPage() {
  const { items, total, setQty, remove, clear } = useCart();

  if (items.length === 0) {
    return (
      <section className="mx-auto flex max-w-2xl flex-col items-center px-5 py-24 text-center">
        <ShoppingBag className="h-12 w-12 text-stone-300" />
        <h1 className="mt-4 text-2xl font-bold text-stone-900">Your cart is empty</h1>
        <p className="mt-2 text-stone-500">Looks like you haven&apos;t added anything yet.</p>
        <Link href="/shop" className="mt-6 rounded-full bg-stone-900 px-6 py-3 text-sm font-semibold text-white hover:bg-stone-800">
          Start shopping
        </Link>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-4xl px-5 py-12">
      <div className="mb-8 flex items-center justify-between">
        <h1 className="text-3xl font-bold text-stone-900">Your cart</h1>
        <button onClick={clear} className="text-sm text-stone-500 hover:text-red-600">
          Clear cart
        </button>
      </div>

      <div className="space-y-4">
        {items.map((i) => (
          <div key={i.id} className="flex items-center gap-4 rounded-2xl border border-stone-200 bg-white p-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-stone-100 text-3xl">
              {i.emoji}
            </div>
            <div className="flex-1">
              <Link href={`/product/${i.id}`} className="font-semibold text-stone-900 hover:underline">
                {i.name}
              </Link>
              <p className="text-sm text-stone-500">${i.price}</p>
            </div>
            <div className="flex items-center gap-2">
              <button onClick={() => setQty(i.id, i.qty - 1)} className="rounded-full border border-stone-300 p-1.5 hover:bg-stone-100">
                <Minus className="h-4 w-4" />
              </button>
              <span className="w-6 text-center font-medium">{i.qty}</span>
              <button onClick={() => setQty(i.id, i.qty + 1)} className="rounded-full border border-stone-300 p-1.5 hover:bg-stone-100">
                <Plus className="h-4 w-4" />
              </button>
            </div>
            <p className="w-20 text-right font-semibold text-stone-900">${i.price * i.qty}</p>
            <button onClick={() => remove(i.id)} className="text-stone-400 hover:text-red-600" aria-label="Remove">
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>

      <div className="mt-8 flex flex-col items-end gap-4 rounded-2xl bg-stone-100 p-6">
        <div className="flex w-full max-w-xs items-center justify-between text-lg">
          <span className="font-medium text-stone-600">Subtotal</span>
          <span className="font-bold text-stone-900">${total}</span>
        </div>
        <p className="w-full max-w-xs text-right text-xs text-stone-500">
          Shipping &amp; taxes calculated at checkout.
        </p>
        <button className="w-full max-w-xs rounded-full bg-brand-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-600">
          Checkout
        </button>
        <Link href="/shop" className="text-sm text-stone-500 hover:text-stone-900">
          Continue shopping
        </Link>
      </div>
    </section>
  );
}
