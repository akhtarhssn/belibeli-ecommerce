'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { api } from '@/lib/api';
import {
  Upload,
  X,
  Loader2,
  Save,
  Image as ImageIcon,
  Plus,
  Package,
  DollarSign,
  Tag,
  Sparkles,
  Check,
} from 'lucide-react';

const SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
const GENDERS = [
  { value: 'men', label: 'Men' },
  { value: 'women', label: 'Women' },
  { value: 'unisex', label: 'Unisex' },
];
const DISCOUNT_TYPES = [
  { value: 'percentage', label: 'Percentage (%)' },
  { value: 'fixed', label: 'Fixed Amount (Rp)' },
];

interface ProductFormProps {
  initialData?: any;
  isEdit?: boolean;
}

export default function ProductForm({ initialData, isEdit }: ProductFormProps) {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [categories, setCategories] = useState<any[]>([]);
  const [formData, setFormData] = useState({
    name: initialData?.name || '',
    description: initialData?.description || '',
    price: initialData?.price || '',
    inventory: initialData?.inventory || '',
    category: initialData?.category?._id || initialData?.category || '',
    images: initialData?.images || [],
    thumbnail: initialData?.thumbnail || '',
    isFlashSale: initialData?.isFlashSale || false,
    sizes: initialData?.sizes || [],
    gender: initialData?.gender || '',
    discount: initialData?.discount || '',
    discountType: initialData?.discountType || 'percentage',
  });

  const [gallerySlots, setGallerySlots] = useState<string[]>(['', '', '', '']);
  const galleryInputRefs = useRef<(HTMLInputElement | null)[]>([]);

  // Category Modal State
  const [isCategoryModalOpen, setIsCategoryModalOpen] = useState(false);
  const [newCategoryName, setNewCategoryName] = useState('');
  const [newCategoryDescription, setNewCategoryDescription] = useState('');
  const [isCreatingCategory, setIsCreatingCategory] = useState(false);

  useEffect(() => {
    async function fetchCategories() {
      try {
        const res = await api.get('/categories');
        setCategories(res.data);
      } catch (err) {
        console.error('Failed to fetch categories');
      }
    }
    fetchCategories();
  }, []);

  const handleSubmit = async (e: React.FormEvent, isDraft = false) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const allImages = formData.thumbnail
        ? [formData.thumbnail, ...formData.images.filter((u: string) => u !== formData.thumbnail)]
        : formData.images;

      const payload = {
        ...formData,
        price: Number(formData.price),
        inventory: Number(formData.inventory),
        discount: formData.discount ? Number(formData.discount) : undefined,
        images: allImages,
        isDraft,
      };

      if (isEdit) {
        await api.patch(`/products/${initialData._id}`, payload);
      } else {
        await api.post('/products', payload);
      }

      router.push('/dashboard/seller/products');
      router.refresh();
    } catch (err: any) {
      alert(err.message || 'Something went wrong');
    } finally {
      setIsLoading(false);
    }
  };

  const toggleSize = (size: string) => {
    setFormData((prev: any) => ({
      ...prev,
      sizes: prev.sizes.includes(size)
        ? prev.sizes.filter((s: string) => s !== size)
        : [...prev.sizes, size],
    }));
  };

  const handleThumbnailUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setFormData((prev: any) => ({ ...prev, thumbnail: reader.result as string }));
    };
    reader.readAsDataURL(file);
  };

  const handleGalleryUpload = (e: React.ChangeEvent<HTMLInputElement>, slotIndex: number) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const url = reader.result as string;
      setGallerySlots((prev) => {
        const next = [...prev];
        next[slotIndex] = url;
        return next;
      });
      setFormData((prev: any) => ({
        ...prev,
        images: [...prev.images, url],
      }));
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const removeGalleryImage = (slotIndex: number) => {
    setGallerySlots((prev) => {
      const next = [...prev];
      next[slotIndex] = '';
      return next;
    });
    setFormData((prev: any) => ({
      ...prev,
      images: prev.images.filter((_: string, i: number) => i !== slotIndex),
    }));
  };

  const removeThumbnail = () => {
    setFormData((prev: any) => ({ ...prev, thumbnail: '' }));
  };

  const handleCreateCategory = async () => {
    if (!newCategoryName.trim()) return;
    setIsCreatingCategory(true);
    try {
      const res = await api.post('/categories', {
        name: newCategoryName,
        description: newCategoryDescription,
      });
      // Add the new category to the list and select it
      setCategories((prev) => [...prev, res.data]);
      setFormData((prev) => ({ ...prev, category: res.data._id }));

      // Reset and close modal
      setNewCategoryName('');
      setNewCategoryDescription('');
      setIsCategoryModalOpen(false);
    } catch (err: any) {
      alert(err.message || 'Failed to create category');
    } finally {
      setIsCreatingCategory(false);
    }
  };

  return (
    <>
      <form onSubmit={(e) => handleSubmit(e, false)} className="pb-10 relative">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <Package size={24} className="text-gray-900" />
            {isEdit ? "Edit Product" : "Add New Product"}
          </h1>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={(e) => handleSubmit(e as any, true)}
              disabled={isLoading}
              className="px-5 py-2.5 text-sm font-semibold text-gray-700 bg-white border border-gray-200 rounded-full hover:bg-gray-50 transition-colors disabled:opacity-50 flex items-center gap-2"
            >
              <Save size={16} />
              Save Draf
            </button>
            <button
              type="submit"
              disabled={isLoading}
              className="px-5 py-2.5 text-sm font-semibold text-white bg-gray-900 rounded-full hover:bg-white hover:text-gray-900 duration-300 hover:outline cursor-pointer transition-colors disabled:opacity-50 flex items-center gap-2"
            >
              {isLoading ? <Loader2 className="animate-spin" size={16} /> : (!isEdit && <Plus size={16} />)}
              {isEdit ? "Update Product" : "Publish Product"}
            </button>
          </div>
        </div>

        {/* Main Grid: 8 cols left, 4 cols right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* LEFT SIDE — 8 columns */}
          <div className="lg:col-span-7 space-y-6">
            {/* Card 1: Product Information */}
            <div className="bg-white rounded-2xl p-6 space-y-5 shadow-sm border border-gray-100">
              <h2 className="text-lg font-bold text-gray-900">
                General Information
              </h2>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Name Product
                </label>
                <input
                  required
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 bg-[#f4f4f5] rounded-xl text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-900 transition-all border-none"
                  placeholder="e.g. Puffer Jacket With Pocket Detail"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Description Product
                </label>
                <textarea
                  required
                  rows={4}
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-4 py-3 bg-[#f4f4f5] rounded-xl text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-900 transition-all resize-none border-none"
                  placeholder="Cropped puffer jacket made of technical fabric..."
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                {/* Size selector */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Size
                    <span className="block text-xs text-gray-400 font-normal mt-0.5">Pick Available Size</span>
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {SIZES.map((size) => {
                      const active = formData.sizes.includes(size);
                      return (
                        <button
                          key={size}
                          type="button"
                          onClick={() => toggleSize(size)}
                          className={`min-w-[40px] h-[40px] px-2 rounded-lg text-sm font-medium transition-all ${active
                            ? 'bg-gray-900 text-white'
                            : 'bg-[#f4f4f5] text-gray-600 hover:bg-gray-200'
                            }`}
                        >
                          {size}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Gender radio */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Gender
                    <span className="block text-xs text-gray-400 font-normal mt-0.5">Pick Available Gender</span>
                  </label>
                  <div className="flex gap-4 items-center h-[40px]">
                    {GENDERS.map((g) => (
                      <label
                        key={g.value}
                        className="flex items-center gap-2 cursor-pointer group"
                      >
                        <div className="relative flex items-center justify-center w-5 h-5">
                          <input
                            type="radio"
                            name="gender"
                            value={g.value}
                            checked={formData.gender === g.value}
                            onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
                            className="peer sr-only"
                          />
                          <div className={`w-4 h-4 rounded-full border-2 ${formData.gender === g.value ? 'border-gray-900' : 'border-gray-400 group-hover:border-gray-500'} flex items-center justify-center transition-colors`}>
                            {formData.gender === g.value && (
                              <div className="w-2 h-2 rounded-full bg-gray-900" />
                            )}
                          </div>
                        </div>
                        <span className="text-sm font-medium text-gray-700">{g.label}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Card 2: Pricing & Inventory */}
            <div className="bg-white rounded-2xl p-6 space-y-5 shadow-sm border border-gray-100">
              <h2 className="text-lg font-bold text-gray-900">
                Pricing And Stock
              </h2>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Base Pricing
                  </label>
                  <input
                    required
                    type="text"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                    className="w-full px-4 py-3 bg-[#f4f4f5] rounded-xl text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-900 transition-all border-none"
                    placeholder="$47.55"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Stock
                  </label>
                  <input
                    required
                    type="number"
                    value={formData.inventory}
                    onChange={(e) => setFormData({ ...formData, inventory: e.target.value })}
                    className="w-full px-4 py-3 bg-[#f4f4f5] rounded-xl text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-900 transition-all border-none"
                    placeholder="77"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Discount
                  </label>
                  <input
                    type="text"
                    value={formData.discount}
                    onChange={(e) => setFormData({ ...formData, discount: e.target.value })}
                    className="w-full px-4 py-3 bg-[#f4f4f5] rounded-xl text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-900 transition-all border-none"
                    placeholder="10%"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Discount Type
                  </label>
                  <select
                    value={formData.discountType}
                    onChange={(e) => setFormData({ ...formData, discountType: e.target.value })}
                    className="w-full px-4 py-3 bg-[#f4f4f5] rounded-xl text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-gray-900 transition-all appearance-none border-none"
                  >
                    {DISCOUNT_TYPES.map((dt) => (
                      <option key={dt.value} value={dt.value}>
                        {dt.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE — 4 columns */}
          <div className="lg:col-span-5 space-y-6">
            {/* Thumbnail + Gallery Card */}
            <div className="bg-white rounded-2xl p-6 space-y-5 shadow-sm border border-gray-100">
              <h2 className="text-lg font-bold text-gray-900">
                Upload Img
              </h2>

              {/* Main Thumbnail */}
              <div>
                {formData.thumbnail ? (
                  <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-[#f4f4f5] group">
                    <img
                      src={formData.thumbnail}
                      alt="Thumbnail"
                      className="w-full h-full object-cover mix-blend-multiply"
                    />
                    <button
                      type="button"
                      onClick={removeThumbnail}
                      className="absolute top-2 right-2 p-1.5 bg-white/90 backdrop-blur rounded-lg text-gray-600 hover:text-rose-500 opacity-0 group-hover:opacity-100 transition-all shadow-sm"
                    >
                      <X size={14} />
                    </button>
                  </div>
                ) : (
                  <label className="flex flex-col items-center justify-center aspect-[4/3] rounded-xl border-none bg-[#f4f4f5] cursor-pointer hover:bg-gray-200 transition-all">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleThumbnailUpload}
                      className="sr-only"
                    />
                    <div className="flex flex-col items-center text-center px-4">
                      <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center mb-3 shadow-sm">
                        <Upload size={20} className="text-gray-400" />
                      </div>
                      <p className="text-sm font-medium text-gray-700">
                        Upload Image
                      </p>
                    </div>
                  </label>
                )}
              </div>

              {/* Gallery strip */}
              <div className="flex gap-3 justify-between">
                {gallerySlots.slice(0, 3).map((slot, idx) => (
                  <div key={idx} className="flex-1 aspect-square relative">
                    {slot ? (
                      <div className="w-full h-full rounded-xl overflow-hidden bg-[#f4f4f5] group border border-gray-200">
                        <img src={slot} alt="" className="w-full h-full object-cover mix-blend-multiply" />
                        <button
                          type="button"
                          onClick={() => removeGalleryImage(idx)}
                          className="absolute top-0.5 right-0.5 p-0.5 bg-white/90 backdrop-blur rounded text-gray-500 hover:text-rose-500 opacity-0 group-hover:opacity-100 transition-all shadow-sm"
                        >
                          <X size={10} />
                        </button>
                      </div>
                    ) : (
                      <div className="w-full h-full rounded-xl border border-gray-200 bg-white"></div>
                    )}
                  </div>
                ))}
                <div className="flex-1 aspect-square">
                  <label className="flex items-center justify-center w-full h-full rounded-xl border-2 border-dashed border-gray-200 bg-white cursor-pointer hover:border-gray-300 transition-all">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => {
                        const emptyIndex = gallerySlots.findIndex(s => s === '');
                        if (emptyIndex !== -1 && emptyIndex < 3) {
                          handleGalleryUpload(e, emptyIndex);
                        }
                      }}
                      className="sr-only"
                    />
                    <div className="w-6 h-6 rounded-full bg-gray-900 flex items-center justify-center text-white">
                      <Plus size={14} className="text-white" />
                    </div>
                  </label>
                </div>
              </div>
            </div>

            {/* Category Card */}
            <div className="bg-white rounded-2xl p-6 space-y-5 shadow-sm border border-gray-100">
              <h2 className="text-lg font-bold text-gray-900">
                Category
              </h2>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Product Category
                </label>
                <select
                  required
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full px-4 py-3 bg-[#f4f4f5] rounded-xl text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-gray-900 transition-all appearance-none border-none"
                >
                  <option value="">Jacket</option>
                  {categories.map((cat) => (
                    <option key={cat._id} value={cat._id}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="button"
                onClick={() => setIsCategoryModalOpen(true)}
                className="px-6 py-2.5 text-sm font-semibold text-white bg-gray-900 rounded-full hover:bg-white hover:text-gray-900 duration-300 hover:outline cursor-pointer transition-colors"
              >
                Add Category
              </button>
            </div>
          </div>
        </div>
      </form>

      {/* Add Category Modal */}
      {isCategoryModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
          <div className="bg-white rounded-2xl w-full max-w-lg p-6 shadow-xl relative animate-in fade-in zoom-in duration-200">
            {/* Modal Header */}
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">Add Category</h2>
              <button
                onClick={() => setIsCategoryModalOpen(false)}
                className="w-6 h-6 bg-gray-900 rounded-md flex items-center justify-center text-white hover:bg-gray-800 transition-colors"
              >
                <X size={14} />
              </button>
            </div>

            {/* Modal Body */}
            <div className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-gray-900 mb-1.5">
                  Category Name
                </label>
                <input
                  type="text"
                  value={newCategoryName}
                  onChange={(e) => setNewCategoryName(e.target.value)}
                  placeholder="e.g. Weatherwear"
                  className="w-full px-4 py-3 bg-[#f4f4f5] rounded-xl text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-900 transition-all border-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-900 mb-1.5">
                  Description Category
                </label>
                <textarea
                  rows={4}
                  value={newCategoryDescription}
                  onChange={(e) => setNewCategoryDescription(e.target.value)}
                  placeholder="Weatherwear refers to clothing designed to protect against the elements..."
                  className="w-full px-4 py-3 bg-[#f4f4f5] rounded-xl text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-900 transition-all resize-none border-none"
                />
              </div>

              {/* Modal Footer */}
              <div className="flex justify-end mt-8">
                <button
                  onClick={handleCreateCategory}
                  disabled={isCreatingCategory || !newCategoryName.trim()}
                  className="px-6 py-2.5 text-sm font-semibold text-white bg-gray-900 rounded-full hover:bg-white hover:text-gray-900 duration-300 hover:outline cursor-pointer transition-colors disabled:opacity-50 flex items-center gap-2"
                >
                  {isCreatingCategory ? (
                    <Loader2 size={16} className="animate-spin" />
                  ) : (
                    <Check size={16} />
                  )}
                  Add Category
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
