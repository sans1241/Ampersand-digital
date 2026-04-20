"use client";

import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { getProductById, products } from "@/lib/products";
import { useCart } from "@/lib/cart-context";
import { ProductCard } from "@/components/product-card";
import { useState } from "react";

export default function ProductPage() {
  const params = useParams();
  const router = useRouter();
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  const id = typeof params.id === "string" ? params.id : "";
  const product = getProductById(id);

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-6 md:px-8 py-24 text-center">
        <h1 className="font-display text-5xl font-medium">Not found</h1>
        <p className="mt-4 text-muted">
          That product doesn&apos;t exist.{" "}
          <Link href="/" className="underline text-accent">
            Back to shop
          </Link>
        </p>
      </div>
    );
  }

  const related = products.filter((p) => p.id !== product.id).slice(0, 3);

  const handleAdd = () => {
    addItem(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  const handleBuyNow = () => {
    addItem(product);
    router.push("/cart");
  };

  return (
    <div>
      <section className="max-w-7xl mx-auto px-6 md:px-8 pt-8 pb-16">
        <Link
          href="/"
          className="font-mono text-xs uppercase tracking-widest text-muted hover:text-accent transition-colors inline-block mb-8"
        >
          ← Back to shop
        </Link>

        <div className="grid md:grid-cols-2 gap-8 md:gap-16 items-start">
          {/* Image */}
          <div
            className={`aspect-[4/5] rounded-lg bg-gradient-to-br ${product.gradient} relative overflow-hidden sticky top-24`}
          >
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="font-display text-white text-[10rem] md:text-[14rem] font-light drop-shadow-2xl">
                {product.emoji}
              </span>
            </div>
            <div className="absolute bottom-6 left-6 font-mono text-xs uppercase tracking-widest text-white/90">
              {product.category}
            </div>
          </div>

          {/* Details */}
          <div className="fade-in-up">
            <div className="font-mono text-xs uppercase tracking-widest text-muted mb-4">
              {product.format}
              {product.duration && ` · ${product.duration}`}
            </div>
            <h1 className="font-display text-5xl md:text-7xl font-medium leading-[0.95] tracking-tight">
              {product.name}
            </h1>
            <p className="font-display italic text-2xl md:text-3xl text-accent mt-3">
              {product.tagline}
            </p>

            <div className="my-8 h-px bg-ink/10" />

            <p className="text-lg leading-relaxed text-ink/80">
              {product.description}
            </p>

            <div className="my-8 h-px bg-ink/10" />

            <div className="flex items-baseline justify-between mb-6">
              <div className="font-display text-5xl md:text-6xl font-medium">
                ${product.price}
              </div>
              <div className="font-mono text-xs uppercase tracking-widest text-muted">
                One-time · Instant access
              </div>
            </div>

            <div className="space-y-3">
              <button
                onClick={handleBuyNow}
                className="w-full py-5 bg-ink text-paper font-mono text-xs uppercase tracking-widest rounded-full btn-lift"
              >
                Buy now — ${product.price}
              </button>
              <button
                onClick={handleAdd}
                className="w-full py-5 border border-ink/20 font-mono text-xs uppercase tracking-widest rounded-full btn-lift bg-paper hover:border-ink/60"
              >
                {added ? "✓ Added to cart" : "Add to cart"}
              </button>
            </div>

            <div className="mt-8 grid grid-cols-3 gap-4 font-mono text-[11px] uppercase tracking-widest text-muted">
              <div>
                <div className="text-ink mb-1">↓</div>
                Instant
                <br />
                Download
              </div>
              <div>
                <div className="text-ink mb-1">↺</div>
                30-day
                <br />
                Refund
              </div>
              <div>
                <div className="text-ink mb-1">∞</div>
                Lifetime
                <br />
                Updates
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related */}
      <section className="max-w-7xl mx-auto px-6 md:px-8 py-20 border-t border-ink/10">
        <h2 className="font-display text-4xl md:text-5xl font-medium mb-12">
          You might also <span className="italic">like</span>
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
          {related.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
}
