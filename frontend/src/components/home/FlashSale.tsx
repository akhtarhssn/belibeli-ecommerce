'use client'

import { useRef, useEffect, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ProductCard from "../ui/ProductCard";
import { api } from "@/lib/api";

gsap.registerPlugin(ScrollTrigger);

export default function FlashSale() {
  const [flashProducts, setFlashProducts] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  
  const scrollRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    async function fetchFlashSales() {
      try {
        const result = await api.get('/products?isFlashSale=true');
        setFlashProducts(result.data.result || []);
      } catch (err) {
        console.error('Failed to fetch flash sales', err);
      } finally {
        setIsLoading(false);
      }
    }
    fetchFlashSales();
  }, []);

  const scrollLeft = () => {
    scrollRef.current?.scrollBy({ left: -320, behavior: 'smooth' });
  };
  const scrollRight = () => {
    scrollRef.current?.scrollBy({ left: 320, behavior: 'smooth' });
  };

  useEffect(() => {
    if (flashProducts.length === 0) return;
    const ctx = gsap.context(() => {
      // Heading entrance
      gsap.from(headingRef.current, {
        opacity: 0,
        x: -30,
        duration: 0.7,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: headingRef.current,
          start: 'top 85%',
          toggleActions: 'play none none none',
        }
      });

      // Cards slide in from right
      const cards = scrollRef.current?.querySelectorAll('.flash-card');
      if (cards) {
        gsap.from(cards, {
          opacity: 0,
          x: 50,
          duration: 0.6,
          stagger: 0.08,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: scrollRef.current,
            start: 'top 85%',
            toggleActions: 'play none none none',
          }
        });
      }
    }, sectionRef);
    return () => ctx.revert();
  }, [flashProducts]);

  if (!isLoading && flashProducts.length === 0) return null;

  return (
    <section ref={sectionRef} className="max-w-7xl mx-auto px-4 lg:px-8 mt-16 mb-12">
      <div ref={headingRef} className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 text-2xl font-black tracking-tight text-gray-900">
            <div className="w-10 h-10 bg-rose-500 text-white rounded-2xl shadow-lg shadow-rose-200 flex items-center justify-center text-lg">
              ⚡
            </div>
            Flash Sale
          </div>
          <div className="flex items-center gap-1 font-black">
            <span className="bg-rose-500 text-white text-xs px-2 py-1.5 rounded-lg w-8 text-center">08</span>
            <span className="text-rose-500">:</span>
            <span className="bg-rose-500 text-white text-xs px-2 py-1.5 rounded-lg w-8 text-center">17</span>
            <span className="text-rose-500">:</span>
            <span className="bg-rose-500 text-white text-xs px-2 py-1.5 rounded-lg w-8 text-center">56</span>
          </div>
        </div>
        <div className="flex gap-2">
          <button onClick={scrollLeft} className="w-10 h-8 flex items-center justify-center rounded-xl border border-gray-200 text-gray-400 hover:text-gray-900 hover:border-gray-900 transition-all bg-white shadow-sm">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M15 18l-6-6 6-6"/></svg>
          </button>
          <button onClick={scrollRight} className="w-10 h-8 flex items-center justify-center rounded-xl bg-gray-900 text-white hover:bg-gray-800 transition-all shadow-md shadow-gray-200">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M9 18l6-6-6-6"/></svg>
          </button>
        </div>
      </div>

      <div
        ref={scrollRef}
        className="flex overflow-x-auto hide-scrollbar snap-x gap-6 pb-4 pt-2"
        style={{ scrollBehavior: 'smooth' }}
      >
        {isLoading ? (
          [1, 2, 3].map(i => <div key={i} className="min-w-[240px] aspect-square bg-gray-100 rounded-3xl animate-pulse" />)
        ) : (
          flashProducts.map(product => (
            <div key={product._id} className="flash-card min-w-[200px] lg:min-w-[260px] snap-start shrink-0">
              <ProductCard product={product} />
            </div>
          ))
        )}
      </div>
    </section>
  );
}
