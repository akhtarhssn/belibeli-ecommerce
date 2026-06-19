'use client'

import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ProductCard from "../ui/ProductCard";
import { api } from '@/lib/api';

gsap.registerPlugin(ScrollTrigger);

export default function TodaysForYou({ searchQuery, categoryFilter }: { searchQuery?: string; categoryFilter?: string }) {
  const tabs = ["Best Match", "Top Rated", "Special Discount", "Official Store", "Curated Product"];
  const gridRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const [products, setProducts] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchProducts() {
      setIsLoading(true);
      try {
        let endpoint = '/products';
        const params = new URLSearchParams();
        if (searchQuery) params.append('searchTerm', searchQuery);
        if (categoryFilter) params.append('category', categoryFilter);
        
        const queryString = params.toString();
        if (queryString) endpoint += `?${queryString}`;

        const result = await api.get(endpoint);
        setProducts(result.data.result || []);
      } catch (err) {
        console.error('Failed to fetch products', err);
      } finally {
        setIsLoading(false);
      }
    }
    fetchProducts();
  }, [searchQuery, categoryFilter]);

  useEffect(() => {
    if (products.length === 0) return;
    const ctx = gsap.context(() => {
      // Heading slide in
      gsap.from(headingRef.current, {
        opacity: 0,
        y: 30,
        duration: 0.7,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: headingRef.current,
          start: 'top 85%',
          toggleActions: 'play none none none',
        }
      });

      // Product cards stagger
      const cards = gridRef.current?.querySelectorAll('.product-card-anim');
      if (cards) {
        gsap.from(cards, {
          opacity: 0,
          y: 40,
          duration: 0.6,
          stagger: 0.07,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: gridRef.current,
            start: 'top 85%',
            toggleActions: 'play none none none',
          }
        });
      }
    });
    return () => ctx.revert();
  }, [products]);

  return (
    <section className="max-w-7xl mx-auto px-4 lg:px-8 mt-16 mb-16">
      <div ref={headingRef} className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-6">
        <h2 className="text-2xl font-black tracking-tight text-gray-900 shrink-0">
          {searchQuery ? `Search Results for "${searchQuery}"` : categoryFilter ? `${categoryFilter} Collection` : `Todays For You!`}
        </h2>
        <div className="flex overflow-x-auto hide-scrollbar gap-3 pb-2 md:pb-0 w-full justify-start md:justify-end">
          {tabs.map((tab, i) => (
            <button
              key={i}
              className={`whitespace-nowrap px-5 py-2 rounded-full text-sm font-bold transition-colors border ${i === 0
                ? 'bg-gray-900 border-gray-900 text-white shadow-md'
                : 'bg-white border-gray-200 text-gray-600 hover:border-gray-300 hover:text-gray-900'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 gap-y-6">
           {[1, 2, 3, 4, 5].map(i => (
             <div key={i} className="aspect-square bg-gray-100 rounded-2xl animate-pulse" />
           ))}
        </div>
      ) : products.length > 0 ? (
        <div ref={gridRef} className="grid grid-cols-2 lg:grid-cols-5 gap-4 gap-y-6">
          {products.map((product) => (
            <div key={product._id} className="product-card-anim">
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      ) : (
        <div className="py-20 text-center bg-gray-50 rounded-3xl border border-dashed border-gray-300">
           <p className="text-gray-500 font-bold">No products found matching your search.</p>
        </div>
      )}
    </section>
  );
}
