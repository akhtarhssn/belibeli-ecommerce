'use client';

import { useAuth } from '@/context/AuthContext';
import { Heart, ShoppingCart, Trash2, ArrowRight, Package } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { api } from '@/lib/api';

export default function WishlistPage() {
  const { user } = useAuth();
  const [wishlist, setWishlist] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchWishlist();
  }, []);

  async function fetchWishlist() {
    try {
      const result = await api.get('/users/wishlist');
      setWishlist(result.data);
    } catch (err) {
      console.error('Failed to fetch wishlist', err);
    } finally {
      setIsLoading(false);
    }
  }

  async function removeFromWishlist(productId: string) {
    try {
      await api.delete(`/users/wishlist/${productId}`);
      setWishlist(prev => prev.filter(item => item._id !== productId));
    } catch (err) {
      console.error('Failed to remove item', err);
    }
  }

  return (
    <div className="max-w-7xl mx-auto space-y-10 py-4">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-4xl font-black text-gray-900 tracking-tight">My Wishlist</h1>
          <p className="text-gray-500 font-medium mt-1">Products you've saved for later.</p>
        </div>
        <div className="flex items-center gap-2 text-sm font-bold text-rose-500 bg-rose-50 px-4 py-2 rounded-xl border border-rose-100 shadow-sm">
          <Heart size={16} className="fill-rose-500" />
          {wishlist.length} Items Saved
        </div>
      </div>

      {/* Wishlist Grid */}
      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {[1, 2, 3, 4].map(i => (
            <div key={i} className="bg-white rounded-[2.5rem] border border-gray-100 p-4 animate-pulse space-y-4">
              <div className="aspect-square bg-gray-100 rounded-3xl" />
              <div className="h-6 w-3/4 bg-gray-50 rounded-lg mx-auto" />
              <div className="h-10 w-full bg-gray-50 rounded-2xl" />
            </div>
          ))}
        </div>
      ) : wishlist.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {wishlist.map((product) => (
            <div 
              key={product._id} 
              className="group bg-white rounded-[2.5rem] border border-gray-100 p-4 hover:shadow-2xl hover:shadow-gray-200/50 transition-all duration-500 flex flex-col"
            >
              <div className="relative aspect-square rounded-[2rem] overflow-hidden bg-gray-50 mb-6">
                <img 
                  src={product.images?.[0] || 'https://via.placeholder.com/400'} 
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <button 
                  onClick={() => removeFromWishlist(product._id)}
                  className="absolute top-4 right-4 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-2xl flex items-center justify-center text-rose-500 hover:bg-rose-500 hover:text-white transition-all shadow-sm"
                >
                  <Trash2 size={18} />
                </button>
              </div>

              <div className="flex-1 space-y-2 px-2 text-center">
                <h3 className="font-black text-gray-900 tracking-tight text-lg line-clamp-1">{product.name}</h3>
                <p className="text-gray-400 text-xs font-bold uppercase tracking-widest">{product.category?.name || 'Category'}</p>
                <div className="pt-2">
                  <span className="text-2xl font-black text-gray-900 tracking-tighter">${product.price}</span>
                </div>
              </div>

              <div className="mt-6 flex gap-2">
                <button className="flex-1 bg-gray-900 text-white py-4 rounded-2xl font-bold text-xs flex items-center justify-center gap-2 hover:bg-gray-800 transition-colors">
                  <ShoppingCart size={16} /> Add to Cart
                </button>
                <Link 
                  href={`/products/${product._id}`}
                  className="w-14 h-14 bg-gray-50 text-gray-400 rounded-2xl flex items-center justify-center hover:bg-gray-100 hover:text-gray-900 transition-all"
                >
                  <ArrowRight size={20} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white p-20 rounded-[3rem] border border-dashed border-gray-200 text-center space-y-6">
          <div className="w-20 h-20 bg-rose-50 rounded-3xl flex items-center justify-center mx-auto text-rose-300">
            <Heart size={40} />
          </div>
          <div>
            <h3 className="text-2xl font-black text-gray-900 tracking-tight">Your wishlist is empty</h3>
            <p className="text-gray-400 font-medium max-w-xs mx-auto mt-2">Save items you love to find them later and keep track of price drops.</p>
          </div>
          <Link 
            href="/" 
            className="inline-block px-8 py-4 bg-gray-900 text-white rounded-2xl font-black text-sm hover:scale-105 active:scale-95 transition-all shadow-xl shadow-gray-200"
          >
            Go Shopping
          </Link>
        </div>
      )}
    </div>
  );
}
