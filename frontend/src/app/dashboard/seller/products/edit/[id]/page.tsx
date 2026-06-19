'use client';

import { useState, useEffect, use } from 'react';
import { api } from '@/lib/api';
import ProductForm from '@/components/dashboard/ProductForm';
import { Loader2, AlertCircle } from 'lucide-react';

export default function EditProductPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const productId = resolvedParams.id;

  const [product, setProduct] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function fetchProduct() {
      try {
        const res = await api.get(`/products/${productId}`);
        setProduct(res.data);
      } catch (err: any) {
        setError(err.message || 'Product not found');
      } finally {
        setIsLoading(false);
      }
    }
    fetchProduct();
  }, [productId]);

  if (isLoading) {
    return (
      <div className="flex h-96 items-center justify-center flex-col gap-4">
        <Loader2 className="animate-spin text-gray-900" size={40} />
        <p className="font-bold text-gray-400">Loading Product Data...</p>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="bg-red-50 border border-red-100 p-8 rounded-[2rem] flex items-center gap-6 text-red-600 max-w-2xl">
        <AlertCircle size={32} />
        <div>
          <h3 className="text-xl font-black uppercase tracking-tight">Error</h3>
          <p className="font-medium">{error || 'Could not fetch product details.'}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl">
      <div className="mb-10">
        <div className="flex items-center gap-3 mb-2">
          <span className="text-[10px] font-black bg-gray-900 text-white px-3 py-1 rounded-lg uppercase tracking-widest">Editor</span>
          <span className="text-gray-400 text-xs font-black">ID: {product._id}</span>
        </div>
        <h1 className="text-3xl font-black text-gray-900 tracking-tight">Edit Product</h1>
        <p className="text-gray-500 font-medium">Updating "{product.name}"</p>
      </div>

      <ProductForm initialData={product} isEdit={true} />
    </div>
  );
}
