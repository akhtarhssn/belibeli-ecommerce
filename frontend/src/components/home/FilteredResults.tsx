'use client'

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import ProductCard from "../ui/ProductCard";
import { products } from "@/data/mockData";

gsap.registerPlugin(ScrollTrigger);

export default function FilteredResults({
  searchQuery,
  categoryFilter,
}: {
  searchQuery: string;
  categoryFilter: string;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  let displayProducts = [...products];
  if (searchQuery) {
    displayProducts = displayProducts.filter(
      (p) =>
        p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.category?.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }
  if (categoryFilter) {
    displayProducts = displayProducts.filter((p) => p.category === categoryFilter);
  }

  const heading = searchQuery
    ? `Results for "${searchQuery}"`
    : categoryFilter
      ? `${categoryFilter} Collection`
      : "All Products";

  // Animate section in on mount
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(headingRef.current, {
        opacity: 0,
        x: -20,
        duration: 0.5,
        ease: 'power2.out',
      });

      const cards = gridRef.current?.querySelectorAll('.filter-card-anim');
      if (cards && cards.length > 0) {
        gsap.from(cards, {
          opacity: 0,
          y: 30,
          scale: 0.96,
          duration: 0.5,
          stagger: 0.05,
          ease: 'power2.out',
          delay: 0.1,
        });
      }
    }, sectionRef);
    return () => ctx.revert();
  }, [searchQuery, categoryFilter]);

  return (
    <section ref={sectionRef} className="max-w-7xl mx-auto px-4 lg:px-8 mb-16">
      {/* Result header */}
      <div ref={headingRef} className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <h2 className="text-2xl font-extrabold tracking-tight text-gray-900">{heading}</h2>
          <span className="text-sm font-semibold text-gray-400 bg-gray-100 px-3 py-1 rounded-full">
            {displayProducts.length} items
          </span>
        </div>
        <Link
          href="/"
          className="flex items-center gap-2 text-sm font-bold text-gray-500 hover:text-gray-900 transition bg-gray-100 hover:bg-gray-200 px-4 py-2 rounded-xl"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
          Clear filter
        </Link>
      </div>

      {displayProducts.length === 0 ? (
        <div className="py-20 flex flex-col items-center justify-center text-center gap-4">
          <div className="text-5xl">🔍</div>
          <h3 className="font-extrabold text-xl text-gray-900">No products found</h3>
          <p className="text-gray-500 font-medium text-sm max-w-sm">
            We couldn&apos;t find anything matching your filter. Try a different category or search term.
          </p>
          <Link href="/" className="mt-2 px-6 py-3 bg-gray-900 text-white rounded-xl font-bold text-sm hover:bg-gray-800 transition">
            Browse All Products
          </Link>
        </div>
      ) : (
        <div ref={gridRef} className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 gap-y-6">
          {displayProducts.map((product) => (
            <div key={product.id} className="filter-card-anim">
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
