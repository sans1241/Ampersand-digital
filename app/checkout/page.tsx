"use client";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useCart } from "@/lib/cart-context";

export default function CheckoutPage() {
  const router = useRouter();
  const { items, totalPrice, totalItems } = useCart();
  const [submitting, setSubmitting] = useState(false);

  const [form, setForm] = useState({
    email: "",
    name: "",
    card: "",
    expiry: "",
    cvc: "",
  });

  if (items.length === 0 && !submitting) {
    return (
      <div className="max-w-3xl mx-auto px-6 md:px-8 py-24 text-center">
        <h1 className="font-display text-5xl md:text-6xl font-medium leading-none">
          Nothing to <span className="italic text-accent">check out.</span>
        </h1>
        <p className="mt-6 text-lg text-muted">
          Your cart is empty — add something first.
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

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    // Simulate processing delay
    setTimeout(() => {
      router.push("/success");
    }, 1200);
  };

  const handleChange = (field: keyof typeof form) => (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setForm({ ...form, [field]: e.target.value });
  };

  // Card number formatter (demo only)
  const formatCard = (v: string) =>
    v
      .replace(/\D/g, "")
      .slice(0, 16)
      .replace(/(\d{4})(?=\d)/g, "$1 ");

  const formatExpiry = (v: string) => {
    const digits = v.replace(/\D/g, "").slice(0, 4);
    if (digits.length < 3) return digits;
    return `${digits.slice(0, 2)}/${digits.slice(2)}`;
  };

  return (
    <div className="max-w-5xl mx-auto px-6 md:px-8 py-12 md:py-16">
      <div className="font-mono text-xs uppercase tracking-widest text-muted mb-3">
        Checkout · Demo mode
      </div>
      <h1 className="font-display text-5xl md:text-7xl font-medium leading-none mb-4">
        Last <span className="italic text-accent">step.</span>
      </h1>
      <p className="text-muted mb-12 max-w-xl">
        This is a demo store — no real payment is processed. Enter anything in
        the fields below to see the success flow.
      </p>

      <div className="grid md:grid-cols-[1fr_340px] gap-12">
        <form onSubmit={handleSubmit} className="space-y-10">
          {/* Contact */}
          <fieldset>
            <legend className="font-mono text-xs uppercase tracking-widest text-muted mb-4">
              ① Contact
            </legend>
            <div className="space-y-4">
              <Field
                label="Email"
                type="email"
                value={form.email}
                onChange={handleChange("email")}
                placeholder="you@example.com"
                required
              />
              <Field
                label="Full name"
                value={form.name}
                onChange={handleChange("name")}
                placeholder="Your name"
                required
              />
            </div>
          </fieldset>

          {/* Payment */}
          <fieldset>
            <legend className="font-mono text-xs uppercase tracking-widest text-muted mb-4">
              ② Payment (demo)
            </legend>
            <div className="space-y-4">
              <Field
                label="Card number"
                value={form.card}
                onChange={(e) =>
                  setForm({ ...form, card: formatCard(e.target.value) })
                }
                placeholder="4242 4242 4242 4242"
                required
                inputMode="numeric"
              />
              <div className="grid grid-cols-2 gap-4">
                <Field
                  label="Expiry"
                  value={form.expiry}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      expiry: formatExpiry(e.target.value),
                    })
                  }
                  placeholder="MM/YY"
                  required
                  inputMode="numeric"
                />
                <Field
                  label="CVC"
                  value={form.cvc}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      cvc: e.target.value.replace(/\D/g, "").slice(0, 4),
                    })
                  }
                  placeholder="123"
                  required
                  inputMode="numeric"
                />
              </div>
            </div>
            <div className="mt-4 font-mono text-[11px] uppercase tracking-widest text-muted">
              ⚠ Demo store — do not enter real card details
            </div>
          </fieldset>

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-5 bg-accent text-paper font-mono text-xs uppercase tracking-widest rounded-full btn-lift disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {submitting ? "Processing…" : `Pay $${totalPrice} →`}
          </button>
        </form>

        {/* Summary */}
        <div className="md:sticky md:top-24 h-fit order-first md:order-last">
          <div className="bg-ink text-paper rounded-2xl p-8">
            <div className="font-mono text-xs uppercase tracking-widest text-paper/60 mb-6">
              Order · {totalItems} {totalItems === 1 ? "item" : "items"}
            </div>
            <div className="space-y-4 mb-6">
              {items.map((item) => (
                <div
                  key={item.product.id}
                  className="flex justify-between text-sm"
                >
                  <div className="flex-1 min-w-0 pr-3">
                    <div className="font-display text-base leading-tight truncate">
                      {item.product.name}
                    </div>
                    <div className="font-mono text-[10px] uppercase tracking-widest text-paper/50 mt-0.5">
                      Qty {item.quantity}
                    </div>
                  </div>
                  <div className="font-mono shrink-0">
                    ${item.product.price * item.quantity}
                  </div>
                </div>
              ))}
            </div>
            <div className="my-6 h-px bg-paper/20" />
            <div className="flex items-baseline justify-between">
              <span className="font-display text-2xl">Total</span>
              <span className="font-display text-4xl font-medium">
                ${totalPrice}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Field({
  label,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement> & { label: string }) {
  return (
    <label className="block">
      <span className="font-mono text-[11px] uppercase tracking-widest text-muted mb-1.5 block">
        {label}
      </span>
      <input
        {...props}
        className="w-full px-4 py-3.5 bg-paper border border-ink/15 rounded-lg focus:outline-none focus:border-ink transition-colors text-base"
      />
    </label>
  );
}
