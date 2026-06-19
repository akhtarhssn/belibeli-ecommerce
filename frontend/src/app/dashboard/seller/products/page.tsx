'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import { api } from '@/lib/api';
import { Package, Plus, Pencil, Trash2, ExternalLink, Loader2, AlertCircle, ShoppingBag } from 'lucide-react';
import DashboardHeader from '@/components/dashboard/DashboardHeader';
import Link from 'next/link';
import Image from 'next/image';

export default function ManageProductsPage() {
  const { user } = useAuth();
  const [products, setProducts] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function fetchMyProducts() {
      setIsLoading(true);
      try {
        // 1. Get my store ID
        const storeRes = await api.get('/stores/my-store');
        console.log("Store Res:", storeRes);
        const storeId = storeRes.data._id;

        // 2. Fetch products for this store
        const productsRes = await api.get(`/products?store=${storeId}&isDeleted=false`);
        setProducts(productsRes.data.result || []);
      } catch (err: any) {
        console.error(err);
        setError('Failed to load products');
      } finally {
        setIsLoading(false);
      }
    }

    if (user) fetchMyProducts();
  }, [user]);

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this product?')) return;

    try {
      await api.delete(`/products/${id}`);
      setProducts(prev => prev.filter(p => p._id !== id));
    } catch (err: any) {
      alert('Failed to delete product');
    }
  };

  if (isLoading) {
    return (
      <div className="flex h-96 items-center justify-center flex-col gap-4">
        <Loader2 className="animate-spin text-gray-900" size={40} />
        <p className="font-bold text-gray-400">Loading your catalog...</p>
      </div>
    );
  }

  return (
    <div className="max-w-[1400px] mx-auto pb-10">
      <DashboardHeader title="Products" storeName={user?.email} />

      {/* Page Content Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
        <div>
          <h2 className="text-xl font-bold text-gray-900">Product List</h2>
          <p className="text-sm text-gray-500 font-medium mt-1">Manage, update, or remove products from your store catalog.</p>
        </div>
        <Link
          href="/dashboard/seller/add-product"
          className="flex items-center gap-2 bg-gray-900 text-white px-6 py-3 rounded-xl font-bold text-sm hover:bg-gray-800 transition-colors shadow-sm"
        >
          <Plus size={18} /> Add Product
        </Link>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-100 p-6 rounded-[2rem] flex items-center gap-4 text-red-600 mb-8">
          <AlertCircle size={24} />
          <p className="font-black text-sm uppercase tracking-tight">{error}</p>
        </div>
      )}

      {products.length === 0 ? (
        <div className="bg-white rounded-[3rem] border border-gray-100 p-20 text-center flex flex-col items-center gap-6">
          <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center text-gray-300">
            <ShoppingBag size={40} />
          </div>
          <div>
            <h3 className="text-xl font-black text-gray-900">Your store is empty</h3>
            <p className="text-gray-500 font-medium">Start selling by adding your first product.</p>
          </div>
          <Link
            href="/dashboard/seller/add-product"
            className="px-8 py-4 bg-gray-900 text-white rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl shadow-gray-200"
          >
            Add My First Product
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          {products.map((product) => (
            <div
              key={product._id}
              className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm flex flex-col md:flex-row items-center gap-6 group hover:border-gray-900 transition-all duration-300"
            >
              {/* Image */}
              <div className="w-28 h-28 bg-[#f4f4f5] rounded-xl overflow-hidden shrink-0">
                <Image
                  src={product.images?.[0] || 'https://images.unsplash.com/photo-1588850567047-1845a9eeefa0'}
                  alt={product.name}
                  width={150}
                  height={150}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0 w-full">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-[10px] font-bold bg-[#f4f4f5] text-gray-600 px-2 py-1 rounded-md uppercase tracking-wider">
                    {product.category?.name || 'Category'}
                  </span>
                  {product.isFlashSale && (
                    <span className="text-[10px] font-bold bg-gray-900 text-white px-2 py-1 rounded-md uppercase tracking-wider">
                      Flash Sale
                    </span>
                  )}
                </div>
                <h3 className="text-lg font-bold text-gray-900 truncate mb-1">
                  {product.name}
                </h3>
                <p className="text-sm font-bold text-gray-900">Rp {product.price?.toLocaleString()}</p>
                <div className="flex items-center gap-4 text-xs font-medium text-gray-500 mt-2">
                  <span className="flex items-center gap-1"><Package size={14} /> Stock: {product.inventory}</span>
                  <span>•</span>
                  <span>Rating: {product.rating || 'N/A'}</span>
                </div>
              </div>

              {/* Actions */}
              <div className="flex md:flex-col gap-2 w-full md:w-auto mt-4 md:mt-0 shrink-0">
                <Link
                  href={`/product/${product._id}`}
                  className="w-full md:w-10 h-10 flex items-center justify-center bg-[#f4f4f5] text-gray-500 rounded-lg hover:bg-gray-200 hover:text-gray-900 transition-colors"
                  title="View Publicly"
                >
                  <ExternalLink size={16} />
                </Link>
                <Link
                  href={`/dashboard/seller/products/edit/${product._id}`}
                  className="w-full md:w-10 h-10 flex items-center justify-center bg-[#f4f4f5] text-gray-500 rounded-lg hover:bg-gray-200 hover:text-gray-900 transition-colors"
                  title="Edit Product"
                >
                  <Pencil size={16} />
                </Link>
                <button
                  onClick={() => handleDelete(product._id)}
                  className="w-full md:w-10 h-10 flex items-center justify-center bg-[#ffe4e6] text-rose-500 rounded-lg hover:bg-rose-200 transition-colors"
                  title="Delete Product"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
