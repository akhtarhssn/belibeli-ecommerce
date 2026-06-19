'use client'

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import StoreCard from "../ui/StoreCard";
import { api } from "@/lib/api";

gsap.registerPlugin(ScrollTrigger);

export default function BestSellingStore() {
  const [stores, setStores] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const scrollRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const bannerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  const scrollLeft = () => scrollRef.current?.scrollBy({ left: -300, behavior: 'smooth' });
  const scrollRight = () => scrollRef.current?.scrollBy({ left: 300, behavior: 'smooth' });

  useEffect(() => {
    async function fetchStores() {
      try {
        const result = await api.get('/stores');
        setStores(result.data.result || []);
      } catch (err) {
        console.error('Failed to fetch stores', err);
      } finally {
        setIsLoading(false);
      }
    }
    fetchStores();
  }, []);

  useEffect(() => {
    if (stores.length === 0) return;
    const ctx = gsap.context(() => {
      // Heading
      gsap.from('.bss-heading', {
        opacity: 0,
        y: 20,
        duration: 0.6,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 85%',
          toggleActions: 'play none none none',
        }
      });

      // Banner col slides in from left
      gsap.from(bannerRef.current, {
        opacity: 0,
        x: -40,
        duration: 0.7,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          toggleActions: 'play none none none',
        }
      });

      // Store cards stagger from right
      const cards = cardsRef.current?.querySelectorAll('.store-card-anim');
      if (cards) {
        gsap.from(cards, {
          opacity: 0,
          x: 40,
          duration: 0.6,
          stagger: 0.15,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            toggleActions: 'play none none none',
          }
        });
      }
    }, sectionRef);
    return () => ctx.revert();
  }, [stores]);

  if (!isLoading && stores.length === 0) return null;

  return (
    <section ref={sectionRef} className="max-w-7xl mx-auto px-4 lg:px-8 mt-16 mb-20 relative">
      <div className="flex items-center justify-between mb-10">
        <h2 className="bss-heading text-3xl font-black tracking-tighter text-gray-900 underline decoration-gray-100 decoration-4 underline-offset-8">Best Selling Stores</h2>
        <div className="flex gap-2 lg:hidden">
          <button onClick={scrollLeft} className="w-10 h-10 flex items-center justify-center rounded-xl border border-gray-200 text-gray-400 hover:text-gray-900 transition bg-white shadow-sm">←</button>
          <button onClick={scrollRight} className="w-10 h-10 flex items-center justify-center rounded-xl bg-gray-900 text-white shadow-lg shadow-gray-200">→</button>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">

        {/* Banner Column */}
        <div ref={bannerRef} className="lg:col-span-1 rounded-[2.5rem] overflow-hidden relative min-h-[450px] flex flex-col justify-end p-10 text-center shadow-2xl shadow-gray-200/50">
          <img src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=80" alt="Mall" className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/40 to-transparent"></div>

          <div className="relative z-10 bg-white/10 backdrop-blur-xl p-8 rounded-[2rem] mx-auto w-full border border-white/20 shadow-2xl">
            <h3 className="text-3xl font-black mb-3 text-white tracking-tighter">BeliBeli Mall</h3>
            <p className="text-sm font-bold text-gray-200 opacity-90 leading-relaxed uppercase tracking-widest">Premium Shopping<br/>Destinations</p>
          </div>
        </div>

        {/* Store Cards */}
        <div className="lg:col-span-2 relative">
          <div className="hidden lg:flex absolute -top-20 right-0 gap-3">
            <button onClick={scrollLeft} className="w-12 h-10 flex items-center justify-center rounded-xl border border-gray-200 text-gray-400 hover:text-gray-900 transition hover:border-gray-900 bg-white shadow-sm">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M15 18l-6-6 6-6"/></svg>
            </button>
            <button onClick={scrollRight} className="w-12 h-10 flex items-center justify-center rounded-xl bg-gray-900 text-white shadow-xl shadow-gray-200 hover:bg-gray-800 transition">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M9 18l6-6-6-6"/></svg>
            </button>
          </div>

          <div
            ref={(el) => { scrollRef.current = el as HTMLDivElement; cardsRef.current = el as HTMLDivElement; }}
            className="flex lg:grid lg:grid-cols-2 overflow-x-auto lg:overflow-visible hide-scrollbar snap-x gap-8 content-between pt-2"
          >
            {isLoading ? (
              [1, 2, 3, 4].map(i => <div key={i} className="min-w-[400px] h-48 bg-gray-100 rounded-[2rem] animate-pulse" />)
            ) : (
              stores.map((store, idx) => (
                <Link
                  key={store._id}
                  href={`/store/${store._id}`}
                  className="store-card-anim min-w-[85vw] sm:min-w-[450px] lg:min-w-0 snap-start shrink-0"
                >
                  <StoreCard store={store} />
                </Link>
              ))
            )}
          </div>
        </div>

      </div>
    </section>
  );
}
