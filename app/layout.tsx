import type { Metadata } from "next";
import "./globals.css";
import { CartProvider } from "@/lib/cart-context";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";

export const metadata: Metadata = {
  title: "Ampersand — Digital goods for makers",
  description:
    "Courses, ebooks, and templates on design, typography, motion, and code. Made by people who ship.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="noise min-h-screen flex flex-col">
        <CartProvider>
          <Nav />
          <main className="flex-1 relative z-10">{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
