# Ampersand — Digital Goods Store

A modern, editorial-styled e-commerce site for digital products (courses, ebooks, templates). Built with **Next.js 14 App Router**, **TypeScript**, and **Tailwind CSS**. Demo checkout — no real payments processed.

## Features

- Product catalog with featured items and categories
- Product detail pages with rich descriptions
- Shopping cart with quantity controls (persists to localStorage)
- Multi-step demo checkout flow
- Success page with order confirmation
- Fully responsive, custom editorial design (Fraunces + Newsreader + JetBrains Mono)
- Zero external dependencies beyond Next/React/Tailwind

## Local development

```bash
# Install dependencies
npm install

# Run the dev server
npm run dev

# Open http://localhost:3000
```

## Project structure

```
app/
  layout.tsx              # Root layout + CartProvider
  page.tsx                # Homepage
  globals.css             # Fonts, animations, utilities
  products/[id]/page.tsx  # Product detail
  cart/page.tsx           # Cart
  checkout/page.tsx       # Demo checkout form
  success/page.tsx        # Order confirmation
components/
  nav.tsx                 # Sticky nav with live cart count
  footer.tsx
  product-card.tsx
lib/
  products.ts             # Product data + helpers
  cart-context.tsx        # Cart state (Context + localStorage)
```

## Customizing products

Edit `lib/products.ts`. Each product has: `id`, `name`, `tagline`, `description`, `price`, `category`, `format`, `gradient` (Tailwind gradient classes), and an `emoji` / symbol rendered as the product visual.

## Deploy to GitHub + Vercel

### 1. Push to GitHub

From the project root:

```bash
git init
git add .
git commit -m "Initial commit: Ampersand digital goods store"
git branch -M main

# Create a new empty repo on GitHub (no README, no .gitignore)
# Then link and push:
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git push -u origin main
```

### 2. Deploy to Vercel

**Option A — Via the web (easiest):**

1. Go to https://vercel.com/new
2. Import your GitHub repo
3. Vercel auto-detects Next.js — leave all settings as default
4. Click **Deploy**

You'll get a live URL in ~60 seconds.

**Option B — Via CLI:**

```bash
npm i -g vercel
vercel login
vercel        # follow prompts; first deploy is preview
vercel --prod # promote to production
```

### 3. Custom domain (optional)

In the Vercel dashboard → your project → **Settings** → **Domains** → add your domain and follow the DNS instructions.

## Going to production

To turn this into a real store, you'd want to add:

- **Real payments**: Stripe Checkout or Stripe Elements
- **Database**: Vercel Postgres, Supabase, or Neon for orders and users
- **Auth**: NextAuth, Clerk, or Supabase Auth
- **File delivery**: signed URLs from S3 / R2 / Vercel Blob after successful payment
- **Email**: Resend or Postmark for order confirmations and download links
- **Admin**: a dashboard to manage products and view orders

## License

MIT — do whatever you want with it.
