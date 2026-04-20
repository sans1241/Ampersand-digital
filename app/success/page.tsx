"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useCart } from "@/lib/cart-context";

export default function SuccessPage() {
  const { clearCart } = useCart();

  useEffect(() => {
    clearCart();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const orderNum = `AMP-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;

  return (
    <div className="max-w-3xl mx-auto px-6 md:px-8 py-24 text-center">
      <div className="fade-in-up">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-accent text-paper font-display text-4xl mb-8">
          ✓
        </div>
        <div className="font-mono text-xs uppercase tracking-widest text-muted mb-4">
          Order {orderNum}
        </div>
        <h1 className="font-display text-6xl md:text-8xl font-medium leading-[0.95]">
          Thank <span className="italic text-accent">you.</span>
        </h1>
        <p className="mt-8 text-lg md:text-xl text-muted max-w-xl mx-auto leading-relaxed">
          Your order has been received. In a real store, we&apos;d email you
          download links right about now. Since this is a demo, consider
          yourself warmly thanked.
        </p>

        <div className="mt-12 grid sm:grid-cols-3 gap-6 max-w-xl mx-auto">
          <Stat label="Status" value="Complete" />
          <Stat label="Delivery" value="Instant" />
          <Stat label="Access" value="Lifetime" />
        </div>

        <Link
          href="/"
          className="inline-block mt-12 px-8 py-4 bg-ink text-paper font-mono text-xs uppercase tracking-widest rounded-full btn-lift"
        >
          ← Back to shop
        </Link>
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="p-5 border border-ink/10 rounded-xl">
      <div className="font-mono text-[10px] uppercase tracking-widest text-muted mb-1">
        {label}
      </div>
      <div className="font-display text-xl font-medium">{value}</div>
    </div>
  );
}
