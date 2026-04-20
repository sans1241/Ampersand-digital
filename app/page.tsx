import { products, getFeaturedProducts } from "@/lib/products";
import { ProductCard } from "@/components/product-card";

export default function Home() {
  const featured = getFeaturedProducts();

  return (
    <div>
      {/* Hero */}
      <section className="relative px-6 md:px-8 pt-12 md:pt-20 pb-16 max-w-7xl mx-auto">
        <div className="fade-in-up">
          <div className="font-mono text-xs uppercase tracking-widest text-muted mb-6">
            ◈ Digital goods, Vol. 01
          </div>
          <h1 className="font-display text-6xl md:text-8xl lg:text-[9rem] font-medium leading-[0.9] tracking-tight">
            Things that
            <br />
            <span className="italic text-accent">teach you</span>
            <br />
            something.
          </h1>
          <div className="mt-10 max-w-xl text-lg md:text-xl text-muted leading-relaxed">
            Courses, ebooks, and templates for people who make things on the
            internet. Made slowly, shipped proudly. No fluff, no filler.
          </div>
        </div>
      </section>

      {/* Marquee */}
      <section className="py-6 border-y border-ink/10 bg-ink text-paper overflow-hidden relative z-10">
        <div className="flex animate-marquee whitespace-nowrap font-display text-3xl md:text-5xl font-medium">
          {[...Array(2)].map((_, i) => (
            <div key={i} className="flex items-center gap-12 pr-12 shrink-0">
              <span>Design</span>
              <span className="text-accent italic">&amp;</span>
              <span>Typography</span>
              <span className="text-accent italic">&amp;</span>
              <span>Motion</span>
              <span className="text-accent italic">&amp;</span>
              <span>Code</span>
              <span className="text-accent italic">&amp;</span>
              <span>Craft</span>
              <span className="text-accent italic">&amp;</span>
            </div>
          ))}
        </div>
      </section>

      {/* Featured */}
      <section id="featured" className="px-6 md:px-8 py-20 max-w-7xl mx-auto">
        <div className="flex items-end justify-between mb-12">
          <div>
            <div className="font-mono text-xs uppercase tracking-widest text-muted mb-3">
              ★ Featured
            </div>
            <h2 className="font-display text-4xl md:text-6xl font-medium leading-none">
              Hand-picked
              <br />
              <span className="italic">this week.</span>
            </h2>
          </div>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* All products */}
      <section className="px-6 md:px-8 py-20 max-w-7xl mx-auto border-t border-ink/10">
        <div className="flex items-end justify-between mb-12">
          <h2 className="font-display text-4xl md:text-6xl font-medium leading-none">
            The full
            <br />
            <span className="italic">catalog.</span>
          </h2>
          <div className="font-mono text-xs uppercase tracking-widest text-muted">
            {products.length} products
          </div>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* About */}
      <section
        id="about"
        className="px-6 md:px-8 py-20 max-w-7xl mx-auto border-t border-ink/10"
      >
        <div className="grid md:grid-cols-2 gap-12 items-start">
          <div>
            <div className="font-mono text-xs uppercase tracking-widest text-muted mb-3">
              About
            </div>
            <h2 className="font-display text-4xl md:text-6xl font-medium leading-none">
              Small studio.
              <br />
              <span className="italic text-accent">Big craft.</span>
            </h2>
          </div>
          <div className="space-y-6 text-lg leading-relaxed text-ink/80">
            <p>
              Ampersand is a one-person studio making digital products for
              designers, developers, and curious makers. Every product is
              written, recorded, and designed by hand — no ghostwriters, no
              AI-filler, no shortcuts.
            </p>
            <p>
              If you buy something and it doesn&apos;t click, email us within 30
              days for a full refund. We&apos;d rather keep the trust than the
              money.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
