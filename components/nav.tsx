"use client";

import Link from "next/link";
import { useCart } from "@/lib/cart-context";

export function Nav() {
  const { totalItems } = useCart();

  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-paper/80 border-b border-ink/10">
      <div className="max-w-7xl mx-auto px-6 md:px-8 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-baseline gap-1 group">
          <span className="font-display text-2xl md:text-3xl font-medium tracking-tight">
            Ampersand
          </span>
          <span className="font-display text-2xl md:text-3xl text-accent italic">
            &amp;
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-8 font-mono text-xs uppercase tracking-widest">
          <Link href="/" className="hover:text-accent transition-colors">
            Shop
          </Link>
          <Link href="/#featured" className="hover:text-accent transition-colors">
            Featured
          </Link>
          <Link href="/#about" className="hover:text-accent transition-colors">
            About
          </Link>
        </nav>

        <Link
          href="/cart"
          className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest hover:text-accent transition-colors"
        >
          <span>Cart</span>
          <span className="relative inline-flex items-center justify-center min-w-[24px] h-6 px-2 rounded-full bg-ink text-paper text-[11px] font-medium">
            {totalItems}
          </span>
        </Link>
      </div>
    </header>
  );
}
