import Image from 'next/image';
import Link from 'next/link';
import { api } from '@/lib/api';
import { useAuth } from '@/context/AuthContext';
import { useState } from 'react';

interface ProductProps {
  product: any; // Using any to accommodate flexibility during integration
  rank?: number;
}

export default function ProductCard({ product, rank }: ProductProps) {
  const { user } = useAuth();
  const [isWishlisted, setIsWishlisted] = useState(false);

  // Handle mapping from backend naming to frontend display
  const id = product._id || product.id;
  const name = product.name || product.title;
  const price = product.price;
  const discountPrice = product.discountPrice || product.oldPrice;
  const image = (product.images && product.images[0]) || product.image;
  const rating = product.rating;
  const isFlashSale = product.isFlashSale || product.sale;
  const inventory = product.inventory;

  const handleWishlist = async (e: React.MouseEvent) => {
    e.preventDefault();
    if (!user) {
      alert('Please login to add items to wishlist');
      return;
    }

    try {
      await api.post('/users/wishlist', { productId: id });
      setIsWishlisted(true);
      // alert('Added to wishlist!');
    } catch (err) {
      console.error('Failed to add to wishlist', err);
    }
  };

  return (
    <Link
      href={`/product/${id}`}
      className="group bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col h-full"
    >
      {/* Image Container */}
      <div className="relative h-50 bg-white aspect-square flex items-center justify-center overflow-hidden">
        <Image
          src={image}
          alt={name}
          width={260}
          height={260}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />

        {/* Wishlist Button */}
        <button
          className={`absolute top-3 right-3 w-8 h-8 bg-white/80 backdrop-blur-md rounded-full flex items-center justify-center shadow-md transition-all z-10 hover:scale-110 active:scale-90 ${
            isWishlisted ? 'text-red-500' : 'text-gray-400 hover:text-red-500'
          }`}
          onClick={handleWishlist}
        >
          <svg className={`w-4 h-4 ${isWishlisted ? 'fill-red-500' : 'fill-current'}`} viewBox="0 0 24 24"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" /></svg>
        </button>
        {rank && (
          <div className="absolute bottom-0 left-0 w-8 h-8 bg-gray-900 text-white flex items-center justify-center font-black text-xs rounded-tr-xl z-10">
            {rank}
          </div>
        )}

        {isFlashSale && (
          <div className="absolute top-3 left-3 px-2 py-1 bg-rose-500 text-white text-[10px] font-black rounded uppercase tracking-tighter">
            Flash Sale
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-1">
        <div className="mb-2">
          <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
            {typeof product.category === 'object' ? product.category.name : product.category}
          </span>
        </div>
        <h3 className="font-bold text-gray-900 text-sm mb-2 line-clamp-2 min-h-[40px] leading-snug group-hover:text-gray-600 transition-colors">
          {name}
        </h3>

        {/* Ratings */}
        <div className="flex items-center gap-1.5 text-xs text-gray-500 mb-2">
          <span className="flex items-center text-yellow-500 font-bold">
            ★ <span className="text-gray-900 ml-1 font-black">{rating?.toFixed(1) || '0.0'}</span>
          </span>
          <span className="text-gray-200">|</span>
          <span className="text-[10px] font-bold text-gray-400">STOCK: {inventory || 0}</span>
        </div>

        <div className="flex items-baseline gap-2 mt-auto">
          <span className="font-black text-gray-900 text-lg tracking-tight">
            ${price?.toLocaleString()}
          </span>
          {discountPrice && (
            <span className="text-xs text-rose-500 line-through font-bold opacity-60">
              ${discountPrice?.toLocaleString()}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
