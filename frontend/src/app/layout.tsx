import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "../components/Header";
import Footer from "../components/Footer";
import CartSidebar from "../components/CartSidebar";
import { CartProvider } from "../context/CartContext";
import { AuthProvider } from "../context/AuthContext";
import SmoothScrollProvider from "../components/providers/SmoothScrollProvider";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "BeliBeli Ecommerce",
  description: "Modern E-Commerce Website",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body suppressHydrationWarning className={`${inter.className} min-h-screen flex flex-col antialiased text-gray-800`}>
        <AuthProvider>
          <CartProvider>
            <SmoothScrollProvider>
              <Header />
              <CartSidebar />
              <main className="flex-1">{children}</main>
              <Footer />
            </SmoothScrollProvider>
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
