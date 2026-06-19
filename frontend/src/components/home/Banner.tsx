'use client'

import { useState, useEffect, useCallback, useRef } from 'react';
import { gsap } from 'gsap';
import Link from 'next/link';

const slides = [
  {
    id: 1,
    tag: '#Big Fashion Sale',
    headline: 'Limited Time Offer!',
    highlight: '50% OFF!',
    sub: 'Redefine Your Everyday Style',
    cta: 'Shop Now',
    ctaLink: '/?category=T-Shirt',
    bg: 'from-[#f0ece4] to-[#e8dfd0]',
    accent: '#c5a880',
    image1: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&q=80',
    image2: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=400&q=80',
    image3: 'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=400&q=80',
  },
  {
    id: 2,
    tag: '#New Collection',
    headline: 'Step Into',
    highlight: 'Premium Style',
    sub: 'Handpicked Premium Footwear For You',
    cta: 'Explore Shoes',
    ctaLink: '/?category=Shoes',
    bg: 'from-[#e8edf5] to-[#d0d9ea]',
    accent: '#7c93c3',
    image1: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&q=80',
    image2: 'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=400&q=80',
    image3: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=400&q=80',
  },
  {
    id: 3,
    tag: '#Flash Sale',
    headline: 'Summer Deals',
    highlight: 'Up to 40% OFF!',
    sub: 'Bags, Watches & Accessories',
    cta: 'View Flash Sale',
    ctaLink: '/?category=Bag',
    bg: 'from-[#f5ebe8] to-[#eadad5]',
    accent: '#c47d6a',
    image1: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=400&q=80',
    image2: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=400&q=80',
    image3: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=400&q=80',
  },
  {
    id: 4,
    tag: '#Denim Days',
    headline: 'Classic Jeans',
    highlight: 'New Arrivals',
    sub: 'Timeless Denim for Every Occasion',
    cta: 'Shop Jeans',
    ctaLink: '/?category=Jeans',
    bg: 'from-[#e5eaf0] to-[#cdd5e0]',
    accent: '#5a7ba8',
    image1: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&q=80',
    image2: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=400&q=80',
    image3: 'https://images.unsplash.com/photo-1604176354204-9268737828e4?w=400&q=80',
  },
];

export default function Banner() {
  const [current, setCurrent] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const imagesRef = useRef<HTMLDivElement>(null);

  const animateTransition = useCallback((nextIdx: number) => {
    if (isAnimating) return;
    setIsAnimating(true);

    const tl = gsap.timeline({
      onComplete: () => {
        setCurrent(nextIdx);
        setIsAnimating(false);
        // Animate in new content
        gsap.fromTo(contentRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' }
        );
        gsap.fromTo(imagesRef.current,
          { opacity: 0, x: 40, scale: 0.95 },
          { opacity: 1, x: 0, scale: 1, duration: 0.6, ease: 'power2.out' }
        );
      }
    });
    tl.to(contentRef.current, { opacity: 0, y: -15, duration: 0.3, ease: 'power2.in' }, 0);
    tl.to(imagesRef.current, { opacity: 0, x: -30, duration: 0.3, ease: 'power2.in' }, 0);
  }, [isAnimating]);

  const goTo = useCallback((idx: number) => animateTransition(idx), [animateTransition]);
  const next = useCallback(() => goTo((current + 1) % slides.length), [current, goTo]);
  const prev = useCallback(() => goTo((current - 1 + slides.length) % slides.length), [current, goTo]);

  // Auto-play
  const resetInterval = useCallback(() => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = setInterval(next, 3000);
  }, [next]);

  useEffect(() => {
    resetInterval();
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [resetInterval]);

  const slide = slides[current];

  return (
    <section className="max-w-7xl mx-auto px-4 lg:px-8 mt-6">
      <div className={`bg-gradient-to-br ${slide.bg} rounded-3xl overflow-hidden relative h-[420px] md:h-[460px] transition-[background] duration-700`}>

        {/* Content */}
        <div className="absolute inset-0 flex flex-col md:flex-row items-center justify-between p-8 lg:p-14 z-10">
          {/* Text */}
          <div ref={contentRef} className="md:w-[55%] flex flex-col items-start gap-3">
            <span className="text-xs font-bold uppercase tracking-widest text-gray-500 bg-white/60 backdrop-blur-sm px-3 py-1 rounded-full">
              {slide.tag}
            </span>
            <h1 className="text-4xl lg:text-6xl font-extrabold text-gray-900 leading-tight">
              {slide.headline}<br />
              <span className="italic font-black" style={{ color: slide.accent }}>{slide.highlight}</span>
            </h1>
            <p className="text-gray-500 text-base font-medium">{slide.sub}</p>

            <Link
              href={slide.ctaLink}
              onClick={resetInterval}
              className="mt-4 px-8 py-3.5 bg-gray-900 text-white rounded-2xl font-bold text-sm hover:bg-gray-800 transition-all shadow-lg hover:shadow-xl active:scale-95 flex items-center gap-2"
            >
              {slide.cta}
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
            </Link>

            {/* Dots */}
            <div className="flex gap-2 mt-4">
              {slides.map((_, i) => (
                <button
                  key={i}
                  onClick={() => { goTo(i); resetInterval(); }}
                  className={`rounded-full transition-all duration-300 ${i === current ? 'w-6 h-2.5 bg-gray-900' : 'w-2.5 h-2.5 bg-gray-400/50 hover:bg-gray-400'}`}
                />
              ))}
            </div>
          </div>

          {/* Product Images (stacked) */}
          <div ref={imagesRef} className="hidden md:flex md:w-[45%] relative h-full items-center justify-end">
            {/* Back card */}
            <div className="absolute right-70 w-50 h-55 rounded-2xl overflow-hidden shadow-lg transform -rotate-20 z-10">
              <img src={slide.image3} alt="" className="w-full h-full object-cover" />
            </div>
            {/* Middle card */}
            <div className="absolute right-40 top-5 w-50 h-55 rounded-2xl overflow-hidden shadow-xl transform -rotate-3 z-20">
              <img src={slide.image2} alt="" className="w-full h-full object-cover" />
            </div>
            {/* Front card */}
            <div className="absolute -right-5 w-50 h-55 rounded-2xl overflow-hidden shadow-2xl rotate-10 z-30 ring-4 ring-white/60">
              <img src={slide.image1} alt="" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>

        {/* Nav Arrows */}
        <button
          onClick={() => { prev(); resetInterval(); }}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center text-gray-700 hover:bg-white shadow-md transition hover:scale-105"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M15 18l-6-6 6-6" /></svg>
        </button>
        <button
          onClick={() => { next(); resetInterval(); }}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center text-gray-700 hover:bg-white shadow-md transition hover:scale-105"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M9 18l6-6-6-6" /></svg>
        </button>

        {/* Slide counter */}
        <div className="absolute bottom-4 right-6 z-20 text-xs font-bold text-gray-500 bg-white/60 backdrop-blur-sm px-2.5 py-1 rounded-full">
          {current + 1} / {slides.length}
        </div>
      </div>
    </section>
  );
}
