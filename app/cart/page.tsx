"use client";

import Link from "next/link";
import { useCart } from "@/lib/cart-context";

export default function CartPage() {
  const { items, updateQuantity, removeItem, totalPrice, totalItems } = useCart();

  if (items.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-6 md:px-8 py-24 text-center">
        <div className="font-mono text-xs uppercase tracking-widest text-muted mb-4">
          Your cart
        </div>
        <h1 className="font-display text-6xl md:text-7xl font-medium leading-none">
          Empty.
          <br />
          <span className="italic text-accent">For now.</span>
        </h1>
        <p className="mt-6 text-lg text-muted">
          You haven&apos;t added anything yet. Let&apos;s fix that.
        </p>
        <Link
          href="/"
          className="inline-block mt-8 px-8 py-4 bg-ink text-paper font-mono text-xs uppercase tracking-widest rounded-full btn-lift"
        >
          Browse the shop →
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-6 md:px-8 py-12 md:py-16">
      <div className="font-mono text-xs uppercase tracking-widest text-muted mb-3">
        Your cart · {totalItems} {totalItems === 1 ? "item" : "items"}
      </div>
      <h1 className="font-display text-5xl md:text-7xl font-medium leading-none mb-12">
        Almost <span className="italic text-accent">yours.</span>
      </h1>

      <div className="grid md:grid-cols-[1fr_340px] gap-12">
        {/* Items */}
        <div className="space-y-6">
          {items.map((item) => (
            <div
              key={item.product.id}
              className="flex gap-4 md:gap-6 pb-6 border-b border-ink/10"
            >
              <Link
                href={`/products/${item.product.id}`}
                className={`w-24 h-24 md:w-32 md:h-32 rounded-lg bg-gradient-to-br ${item.product.gradient} flex items-center justify-center shrink-0`}
              >
                <span className="font-display text-white text-3xl md:text-4xl font-light">
                  {item.product.emoji}
                </span>
              </Link>
              <div className="flex-1 min-w-0">
                <Link
                  href={`/products/${item.product.id}`}
                  className="font-display text-xl md:text-2xl font-medium leading-tight hover:text-accent transition-colors"
                >
                  {item.product.name}
                </Link>
                <div className="font-mono text-[11px] uppercase tracking-widest text-muted mt-1">
                  {item.product.format}
                </div>
                <div className="mt-4 flex items-center gap-4">
                  <div className="flex items-center border border-ink/20 rounded-full">
                    <button
                      onClick={() =>
                        updateQuantity(item.product.id, item.quantity - 1)
                      }
                      className="w-8 h-8 flex items-center justify-center hover:text-accent"
                      aria-label="Decrease quantity"
                    >
                      −
                    </button>
                    <span className="w-8 text-center font-mono text-sm">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() =>
                        updateQuantity(item.product.id, item.quantity + 1)
                      }
                      className="w-8 h-8 flex items-center justify-center hover:text-accent"
                      aria-label="Increase quantity"
                    >
                      +
                    </button>
                  </div>
                  <button
                    onClick={() => removeItem(item.product.id)}
                    className="font-mono text-[11px] uppercase tracking-widest text-muted hover:text-accent transition-colors"
                  >
                    Remove
                  </button>
                </div>
              </div>
              <div className="font-mono text-lg font-medium shrink-0">
                ${item.product.price * item.quantity}
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="md:sticky md:top-24 h-fit">
          <div className="bg-ink text-paper rounded-2xl p-8">
            <div className="font-mono text-xs uppercase tracking-widest text-paper/60 mb-6">
              Order summary
            </div>
            <div className="space-y-3 font-mono text-sm">
              <div className="flex justify-between">
                <span className="text-paper/70">Subtotal</span>
                <span>${totalPrice}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-paper/70">Delivery</span>
                <span>Instant</span>
              </div>
              <div className="flex justify-between">
                <span className="text-paper/70">Tax</span>
                <span>Calculated next</span>
              </div>
            </div>
            <div className="my-6 h-px bg-paper/20" />
            <div className="flex items-baseline justify-between">
              <span className="font-display text-2xl">Total</span>
              <span className="font-display text-4xl font-medium">
                ${totalPrice}
              </span>
            </div>
            <Link
              href="/checkout"
              className="mt-8 w-full py-5 bg-accent text-paper font-mono text-xs uppercase tracking-widest rounded-full btn-lift flex items-center justify-center"
            >
              Checkout →
            </Link>
            <Link
              href="/"
              className="mt-3 w-full py-4 border border-paper/20 font-mono text-xs uppercase tracking-widest rounded-full flex items-center justify-center hover:border-paper/60 transition-colors"
            >
              Keep shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
