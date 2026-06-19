'use client'

import { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { useRouter } from 'next/navigation';
import { products } from '@/data/mockData';

interface SearchSpotlightProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SearchSpotlight({ isOpen, onClose }: SearchSpotlightProps) {
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [mounted, setMounted] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  // Must be mounted on client to use createPortal
  useEffect(() => { setMounted(true); }, []);

  const results = query.trim().length > 0
    ? products.filter(p =>
        p.title.toLowerCase().includes(query.toLowerCase()) ||
        p.category?.toLowerCase().includes(query.toLowerCase())
      ).slice(0, 8)
    : [];

  // Simulate search loading state
  useEffect(() => {
    if (query.trim().length > 0) {
      setIsLoading(true);
      const t = setTimeout(() => setIsLoading(false), 300);
      return () => clearTimeout(t);
    } else {
      setIsLoading(false);
    }
  }, [query]);

  // Focus input when opened
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
      setQuery('');
    }
  }, [isOpen]);

  // Close on Escape
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose]);

  const handleResultClick = (id: number) => {
    onClose();
    router.push(`/product/${id}`);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      onClose();
      router.push(`/?search=${encodeURIComponent(query.trim())}`);
    }
  };

  if (!mounted) return null;

  // Portal renders at document.body level — bypasses header's stacking context
  return createPortal(
    <>
      {/* Full-page blur backdrop — rendered at body level so it truly covers everything */}
      <div
        className={`fixed inset-0 z-[200] transition-all duration-300 ${
          isOpen
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none'
        }`}
        style={{
          backdropFilter: isOpen ? 'blur(10px)' : 'none',
          WebkitBackdropFilter: isOpen ? 'blur(10px)' : 'none',
          backgroundColor: 'rgba(0,0,0,0.08)',
        }}
        onClick={onClose}
      />

      {/* Search Panel — above the backdrop */}
      <div
        className={`fixed top-0 left-0 right-0 z-[201] flex justify-center transition-all duration-300 ease-out ${
          isOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-6 pointer-events-none'
        }`}
        style={{ paddingTop: '80px' }}
      >
        <div
          className="w-full max-w-2xl mx-4 bg-white/96 backdrop-blur-2xl rounded-3xl shadow-2xl border border-gray-200/60 overflow-hidden"
          onClick={e => e.stopPropagation()}
          style={{
            boxShadow: '0 24px 48px rgba(0,0,0,0.18), 0 0 0 1px rgba(0,0,0,0.04)'
          }}
        >
          {/* Search Input Row */}
          <form onSubmit={handleSubmit} className="flex items-center gap-3 px-5 py-4 border-b border-gray-100">
            <svg className="text-gray-400 shrink-0" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
            </svg>
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Search products, categories..."
              className="flex-1 bg-transparent text-gray-900 text-lg font-medium outline-none placeholder-gray-400"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="w-6 h-6 bg-gray-200 rounded-full flex items-center justify-center text-gray-500 hover:bg-gray-300 transition shrink-0"
              >
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                  <path d="M18 6L6 18M6 6l12 12"/>
                </svg>
              </button>
            )}
            <kbd
              className="hidden sm:flex items-center gap-1 text-xs text-gray-400 font-semibold bg-gray-100 px-2 py-1 rounded-lg shrink-0 cursor-pointer hover:bg-gray-200 transition"
              onClick={onClose}
            >
              ESC
            </kbd>
          </form>

          {/* Results Area */}
          <div className="max-h-[60vh] overflow-y-auto">
            {/* Empty state */}
            {!query && (
              <div className="flex flex-col gap-1 py-6 px-5">
                <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Quick browse</p>
                {['T-Shirt', 'Shoes', 'Jacket', 'Watches', 'Bag'].map(cat => (
                  <button
                    key={cat}
                    onClick={() => { onClose(); router.push(`/?category=${encodeURIComponent(cat)}`); }}
                    className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-gray-100 transition text-left group"
                  >
                    <span className="w-8 h-8 bg-gray-100 group-hover:bg-gray-200 rounded-full flex items-center justify-center text-sm transition">🏷️</span>
                    <span className="font-semibold text-gray-700 text-sm">{cat}</span>
                    <svg className="ml-auto text-gray-300 group-hover:text-gray-500 transition" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 18l6-6-6-6"/></svg>
                  </button>
                ))}
              </div>
            )}

            {/* Loading skeleton */}
            {query && isLoading && (
              <div className="flex flex-col gap-3 px-5 py-4">
                <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Searching...</p>
                {[...Array(4)].map((_, i) => (
                  <div key={i} className="flex items-center gap-4 py-3 animate-pulse">
                    <div className="w-12 h-12 bg-gray-200 rounded-xl shrink-0"></div>
                    <div className="flex-1 flex flex-col gap-2">
                      <div className="h-3 bg-gray-200 rounded-full w-3/4"></div>
                      <div className="h-2.5 bg-gray-100 rounded-full w-1/3"></div>
                    </div>
                    <div className="h-3 bg-gray-200 rounded-full w-16"></div>
                  </div>
                ))}
              </div>
            )}

            {/* Results */}
            {query && !isLoading && results.length > 0 && (
              <div className="py-2">
                <p className="text-xs font-bold text-gray-400 uppercase tracking-wider px-5 py-2">
                  {results.length} products found
                </p>
                {results.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => handleResultClick(p.id)}
                    className="w-full flex items-center gap-4 px-5 py-3.5 hover:bg-gray-50 transition-colors text-left group"
                  >
                    <div className="w-12 h-12 bg-gray-100 rounded-xl overflow-hidden shrink-0">
                      <img src={p.image} alt={p.title} className="w-full h-full object-cover mix-blend-multiply" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-semibold text-sm text-gray-900 line-clamp-1">{p.title}</div>
                      <div className="flex items-center gap-2 mt-0.5">
                        <span className="text-xs text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full font-medium">{p.category}</span>
                        {p.rating && <span className="text-xs text-yellow-500 font-bold">★ {p.rating}</span>}
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <div className="font-extrabold text-sm text-gray-900">Rp{p.price.toFixed(3)}</div>
                      {p.oldPrice && <div className="text-xs text-red-400 line-through">Rp{p.oldPrice.toFixed(3)}</div>}
                    </div>
                    <svg className="text-gray-200 group-hover:text-gray-500 transition shrink-0" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 18l6-6-6-6"/></svg>
                  </button>
                ))}
                <div className="border-t border-gray-100 mt-1 px-5 py-4">
                  <button
                    onClick={() => { onClose(); router.push(`/?search=${encodeURIComponent(query)}`); }}
                    className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-gray-900 text-white font-bold text-sm hover:bg-gray-800 transition"
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
                    See all results for &ldquo;{query}&rdquo;
                  </button>
                </div>
              </div>
            )}

            {/* No results */}
            {query && !isLoading && results.length === 0 && (
              <div className="py-12 flex flex-col items-center text-center gap-3">
                <div className="text-4xl">🔍</div>
                <p className="font-bold text-gray-900">No results for &ldquo;{query}&rdquo;</p>
                <p className="text-sm text-gray-500 font-medium">Try a different term or browse categories</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </>,
    document.body // ← Portal target: renders outside header's stacking context
  );
}
