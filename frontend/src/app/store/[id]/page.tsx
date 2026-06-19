'use client';

import { useState, useEffect, use } from 'react';
import { api } from '@/lib/api';
import ProductCard from '@/components/ui/ProductCard';
import { 
  Store, Star, MapPin, ShieldCheck, 
  MessageSquare, Loader2, Search, Filter 
} from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

export default function StorePage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const storeId = resolvedParams.id;

  const [store, setStore] = useState<any>(null);
  const [products, setProducts] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function fetchStoreData() {
      setIsLoading(true);
      try {
        const [storeRes, productsRes] = await Promise.all([
          api.get(`/stores/${storeId}`),
          api.get(`/products?store=${storeId}&isDeleted=false`)
        ]);
        
        setStore(storeRes.data);
        setProducts(productsRes.data.result || []);
      } catch (err: any) {
        setError(err.message || 'Store not found');
      } finally {
        setIsLoading(false);
      }
    }
    fetchStoreData();
  }, [storeId]);

  if (isLoading) {
    return (
      <div className="flex h-[80vh] items-center justify-center flex-col gap-4">
        <Loader2 className="animate-spin text-gray-900" size={48} />
        <p className="font-bold text-gray-400 uppercase tracking-widest text-xs">Loading Store Profile...</p>
      </div>
    );
  }

  if (error || !store) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h2 className="text-3xl font-black text-gray-900 mb-4 tracking-tighter">Store Not Found</h2>
        <p className="text-gray-500 font-medium mb-8">The store you're looking for might have been closed or restricted.</p>
        <Link href="/" className="px-8 py-4 bg-gray-900 text-white rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl shadow-gray-200">
           Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 lg:px-8 py-10 min-h-screen">
      
      {/* ── Store Header ─────────────────────────────────────────────────── */}
      <section className="bg-white rounded-[3rem] border border-gray-100 shadow-xl shadow-gray-200/50 overflow-hidden mb-16">
          <div className="h-48 bg-gray-900 relative">
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-gray-900/40" />
          </div>
          <div className="px-10 pb-10">
              <div className="relative -mt-16 flex flex-col md:flex-row md:items-end justify-between gap-8 mb-10">
                  <div className="flex flex-col md:flex-row items-center md:items-end gap-6">
                      <div className="w-32 h-32 bg-white rounded-[2.5rem] p-3 shadow-2xl relative z-10">
                          <div className="w-full h-full bg-gray-50 rounded-[2rem] flex items-center justify-center font-black text-4xl text-gray-900 border-4 border-white shadow-inner">
                            {store.name[0].toUpperCase()}
                          </div>
                      </div>
                      <div className="text-center md:text-left">
                          <div className="flex items-center justify-center md:justify-start gap-2 mb-2">
                              <h1 className="text-4xl font-black text-gray-900 tracking-tighter">{store.name}</h1>
                              <ShieldCheck size={24} className="text-blue-500 fill-blue-500 text-white" />
                          </div>
                          <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">
                             <span className="flex items-center gap-1.5"><Star size={14} className="fill-yellow-500 text-yellow-500" /> 4.9 Store Rating</span>
                             <span className="w-1.5 h-1.5 bg-gray-200 rounded-full" />
                             <span className="flex items-center gap-1.5"><MapPin size={14} /> Indonesia</span>
                             <span className="w-1.5 h-1.5 bg-gray-200 rounded-full" />
                             <span className="flex items-center gap-1.5 text-green-500"><span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" /> Online</span>
                          </div>
                      </div>
                  </div>
                  <div className="flex gap-3 justify-center">
                      <button className="px-8 py-4 bg-gray-900 text-white rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-gray-800 transition shadow-2xl shadow-gray-200 active:scale-95">Follow</button>
                      <button className="p-4 bg-gray-50 text-gray-500 rounded-2xl border border-gray-100 hover:bg-white hover:border-gray-900 transition active:scale-95"><MessageSquare size={20} /></button>
                  </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-10 border-t border-gray-50">
                  <div className="p-6 bg-gray-50 rounded-3xl border border-transparent hover:border-gray-200 hover:bg-white transition-all text-center">
                       <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Total Products</p>
                       <p className="text-2xl font-black text-gray-900">{products.length}</p>
                  </div>
                  <div className="p-6 bg-gray-50 rounded-3xl border border-transparent hover:border-gray-200 hover:bg-white transition-all text-center">
                       <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Satisfied Buyers</p>
                       <p className="text-2xl font-black text-gray-900">2.5k+</p>
                  </div>
                  <div className="p-6 bg-gray-50 rounded-3xl border border-transparent hover:border-gray-200 hover:bg-white transition-all text-center">
                       <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Chat Response</p>
                       <p className="text-2xl font-black text-gray-900">99%</p>
                  </div>
                  <div className="p-6 bg-gray-50 rounded-3xl border border-transparent hover:border-gray-200 hover:bg-white transition-all text-center">
                       <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Avg. Shipping</p>
                       <p className="text-2xl font-black text-gray-900">12h</p>
                  </div>
              </div>
          </div>
      </section>

      {/* ── Products Grid ─────────────────────────────────────────────────── */}
      <div className="flex items-center justify-between mb-10">
          <div>
              <h2 className="text-3xl font-black text-gray-900 tracking-tight mb-1">Store Catalog</h2>
              <p className="text-gray-500 font-medium">Browse authentic products curated by {store.name}.</p>
          </div>
          <div className="flex gap-4">
              <div className="relative hidden md:block">
                  <input 
                    type="text" 
                    placeholder="Search in store..." 
                    className="pl-12 pr-6 py-4 bg-white border border-gray-200 rounded-[1.5rem] text-xs font-black outline-none focus:border-gray-900 transition-all w-64"
                  />
                  <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
              </div>
              <button className="p-4 bg-white border border-gray-200 rounded-[1.5rem] hover:border-gray-900 transition text-gray-900">
                  <Filter size={18} />
              </button>
          </div>
      </div>

      {products.length === 0 ? (
        <div className="py-20 text-center bg-gray-50 rounded-[3rem] border border-dashed border-gray-200">
             <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-6 text-gray-200 border border-gray-100">
                <Store size={40} />
             </div>
             <p className="font-black text-gray-900 uppercase tracking-widest">No products listed yet</p>
             <p className="text-gray-400 text-sm font-medium mt-2">Check back soon for new arrivals!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {products.map(product => (
                <ProductCard key={product._id} product={product} />
            ))}
        </div>
      )}
    </div>
  );
}
