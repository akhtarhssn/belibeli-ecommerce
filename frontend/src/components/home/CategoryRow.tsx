'use client'

import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { gsap } from 'gsap';
import { api } from '@/lib/api';

gsap.registerPlugin();

export default function CategoryRow({ activeCategory }: { activeCategory?: string }) {
  const router = useRouter();
  const rowRef = useRef<HTMLDivElement>(null);
  const [categories, setCategories] = useState<any[]>([]);

  useEffect(() => {
    async function fetchCategories() {
      try {
        const result = await api.get('/categories');
        setCategories(result.data);
      } catch (err) {
        console.error('Failed to fetch categories', err);
      }
    }
    fetchCategories();
  }, []);

  useEffect(() => {
    const icons = rowRef.current?.querySelectorAll('.cat-icon');
    if (!icons || icons.length === 0) return;
    const ctx = gsap.context(() => {
      gsap.from(icons, {
        opacity: 0,
        y: 20,
        scale: 0.85,
        duration: 0.5,
        stagger: 0.06,
        ease: 'back.out(1.4)',
        clearProps: 'all',
      });
    }, rowRef);
    return () => ctx.revert();
  }, [categories]);

  const navigate = (href: string) => {
    const y = window.scrollY;
    router.push(href, { scroll: false });
    requestAnimationFrame(() => {
      window.scrollTo({ top: y, behavior: 'instant' });
    });
  };

  return (
    <section className="max-w-7xl mx-auto px-4 lg:px-8 mt-10 mb-8">
      <div ref={rowRef} className="flex flex-wrap justify-center sm:justify-start items-center gap-4 lg:gap-6">

        {/* "All" button */}
        <button
          onClick={() => navigate('/')}
          className="cat-icon flex flex-col items-center gap-2 cursor-pointer group"
        >
          <div className={`w-16 h-16 rounded-2xl flex items-center justify-center border transition-all duration-300 group-hover:shadow-md group-hover:-translate-y-1 ${
            !activeCategory
              ? 'bg-gray-900 border-gray-900 shadow-md -translate-y-1'
              : 'bg-white border-gray-100 shadow-sm'
          }`}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={!activeCategory ? 'white' : '#6b7280'} strokeWidth="1.8">
              <rect x="3" y="3" width="7" height="7" rx="1.5"/>
              <rect x="14" y="3" width="7" height="7" rx="1.5"/>
              <rect x="3" y="14" width="7" height="7" rx="1.5"/>
              <rect x="14" y="14" width="7" height="7" rx="1.5"/>
            </svg>
          </div>
          <span className={`text-xs font-bold transition-colors ${!activeCategory ? 'text-gray-900' : 'text-gray-500'}`}>All</span>
        </button>

        {categories.map((cat, i) => {
          const isActive = activeCategory === cat.name;
          // Use an Unsplash placeholder if no image exists
          const catImage = `https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=200&auto=format&fit=crop`;
          
          return (
            <button
              key={cat._id}
              onClick={() => navigate(`/?category=${encodeURIComponent(cat.name)}`)}
              className="cat-icon flex flex-col items-center gap-2 cursor-pointer group"
            >
              <div className={`w-16 h-16 rounded-2xl flex items-center justify-center border overflow-hidden transition-all duration-300 group-hover:shadow-md group-hover:-translate-y-1 ${
                isActive
                  ? 'border-gray-900 shadow-lg -translate-y-1 ring-2 ring-gray-900 ring-offset-2'
                  : 'border-gray-100 bg-white shadow-sm hover:border-gray-200'
              }`}>
                <div className="w-full h-full flex items-center justify-center bg-gray-50 text-gray-400 font-black text-xs">
                   {cat.name.slice(0, 2).toUpperCase()}
                </div>
              </div>
              <span className={`text-xs font-bold transition-colors duration-200 ${isActive ? 'text-gray-900' : 'text-gray-500 group-hover:text-gray-800'}`}>
                {cat.name}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
