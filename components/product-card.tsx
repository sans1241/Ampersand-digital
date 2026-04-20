import Link from "next/link";
import { Product } from "@/lib/products";

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/products/${product.id}`}
      className="group block"
    >
      <div
        className={`aspect-[4/5] rounded-lg bg-gradient-to-br ${product.gradient} relative overflow-hidden mb-4 transition-transform duration-500 group-hover:scale-[0.98]`}
      >
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="font-display text-white text-7xl md:text-8xl font-light drop-shadow-lg">
            {product.emoji}
          </span>
        </div>
        <div className="absolute top-4 left-4 font-mono text-[10px] uppercase tracking-widest text-white/90 px-2 py-1 rounded-full bg-black/20 backdrop-blur">
          {product.category}
        </div>
        {product.featured && (
          <div className="absolute top-4 right-4 font-mono text-[10px] uppercase tracking-widest text-ink px-2 py-1 rounded-full bg-white">
            ★ Featured
          </div>
        )}
      </div>
      <div className="flex items-baseline justify-between gap-4">
        <div className="flex-1 min-w-0">
          <h3 className="font-display text-xl md:text-2xl font-medium leading-tight group-hover:text-accent transition-colors">
            {product.name}
          </h3>
          <p className="text-sm text-muted italic mt-0.5 truncate">
            {product.tagline}
          </p>
        </div>
        <div className="font-mono text-sm font-medium shrink-0">
          ${product.price}
        </div>
      </div>
    </Link>
  );
}
