'use client'

import { useState, use, useRef, useCallback, useEffect } from "react";
import Link from "next/link";
import ProductCard from "@/components/ui/ProductCard";
import { useCart } from "@/context/CartContext";
import { api } from "@/lib/api";
import {
  Star, Share2, Heart, MessageSquare, ShieldCheck,
  MapPin, Loader2, ChevronRight, ShoppingBag,
  CheckCircle2, Plus, Info
} from "lucide-react";
import Image from "next/image";

// ── Toast ────────────────────────────────────────────────────────────────────
function Toast({ message, visible }: { message: string; visible: boolean }) {
  return (
    <div className={`fixed bottom-8 left-1/2 -translate-x-1/2 z-[100] transition-all duration-300 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
      }`}>
      <div className="bg-gray-900 text-white px-6 py-3.5 rounded-2xl shadow-2xl flex items-center gap-3 font-bold text-sm whitespace-nowrap">
        <span className="text-green-400 text-lg">✓</span>
        {message}
      </div>
    </div>
  );
}

// ── Mock Data for Overhaul ───────────────────────────────────────────────────
const MOCK_SPECS = [
  { label: 'Package Dimensions', value: '27.3 x 24.8 x 4.5 cm; 180 g' },
  { label: 'Specification', value: 'Moisture Wicking, Stretchy, SPF/UV Protection, Easy Care' },
  { label: 'Date First Available', value: 'August 08, 2023' },
  { label: 'Department', value: 'Mens' },
];

const MOCK_BUNDLE = [
  { id: 'b1', name: 'Cargo Work Styling Men\'s 100% Cotton B...', price: 233000, image: 'https://images.unsplash.com/photo-1542272604-787c3835535d' },
  { id: 'b2', name: 'Men\'s Multi-function Date Gold-Silver Pa...', price: 450000, image: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314' },
  { id: 'b3', name: 'Sport Running Shoes for Men Men Breath...', price: 335000, image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff' },
];

const MOCK_BEST_SELLERS = [
  { _id: 'rec1', name: 'Urbantage Men\'s Jeans Collection', price: 253000, discountPrice: 310000, images: ['https://images.unsplash.com/photo-1541099649105-f69ad21f3246'], rating: 4.8 },
  { _id: 'rec2', name: 'SWAM All-Men\'s Slip on Shoes Cloth Shoes Doc...', price: 179000, discountPrice: 220000, images: ['https://images.unsplash.com/photo-1560769629-975ec94e6a86'], rating: 4.5 },
  { _id: 'rec3', name: 'Vatnoss Adult Male Distressed Cap Non Co...', price: 125000, discountPrice: 151500, images: ['https://images.unsplash.com/photo-1588850567047-1845a9eeefa0'], rating: 4.2 },
  { _id: 'rec4', name: 'SCOOR Men\'s Flannel Hoodie Shirts Long Slee...', price: 325000, discountPrice: 400000, images: ['https://images.unsplash.com/photo-1617137968427-85924c800a22'], rating: 4.9 },
];

const REVIEW_TAGS = ['All (128)', 'Good Packaging (32)', 'Fast Shipping (15)', 'Latest (12)', 'With Video (8)', 'With Images (10)'];

// ── Main Page ─────────────────────────────────────────────────────────────────
export default function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const productId = resolvedParams.id;

  const [product, setProduct] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  const { addToCart, openCart } = useCart();

  // ── Local UI State ──────────────────────────────────────────────────────────
  const [mainImage, setMainImage] = useState('');
  const [selectedSize, setSelectedSize] = useState('M');
  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [activeTab, setActiveTab] = useState<'description' | 'styling' | 'reviews' | 'bestseller'>('description');
  const [toastVisible, setToastVisible] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  const descriptionRef = useRef<HTMLDivElement>(null);
  const stylingRef = useRef<HTMLDivElement>(null);
  const reviewsRef = useRef<HTMLDivElement>(null);
  const bestsellerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    async function fetchProduct() {
      setIsLoading(true);
      try {
        const result = await api.get(`/products/${productId}`);
        setProduct(result.data);
        setMainImage(result.data.images[0]);
      } catch (err: any) {
        setError(err.message || 'Product not found');
      } finally {
        setIsLoading(false);
      }
    }
    fetchProduct();
  }, [productId]);

  // ── Handlers ────────────────────────────────────────────────────────────────
  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    setToastVisible(true);
    setTimeout(() => setToastVisible(false), 3000);
  }, []);

  const handleAddToCart = () => {
    if (!product) return;
    addToCart({
      productId: product._id,
      title: product.name,
      price: product.price,
      image: product.images[0],
      size: selectedSize,
      color: `Color ${selectedColorIdx + 1}`,
      quantity: 1,
    });
    showToast('Added to bag!');
  };

  const handleBuyNow = () => {
    handleAddToCart();
    openCart();
  };

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      showToast('Link copied to clipboard!');
    } catch {
      showToast('Link copied!');
    }
  };

  const handleTabClick = (tab: typeof activeTab) => {
    setActiveTab(tab);
    const refMap = {
      description: descriptionRef,
      styling: stylingRef,
      reviews: reviewsRef,
      bestseller: bestsellerRef,
    };
    refMap[tab].current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  if (isLoading) {
    return (
      <div className="flex h-[80vh] items-center justify-center flex-col gap-4">
        <Loader2 className="animate-spin text-gray-900" size={48} />
        <p className="font-bold text-gray-400">Loading Product Magic...</p>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h2 className="text-3xl font-black text-gray-900 mb-4">Oops!</h2>
        <p className="text-gray-500 font-bold mb-8">{error || 'Product not found'}</p>
        <Link href="/" className="px-8 py-4 bg-gray-900 text-white rounded-2xl font-bold shadow-xl">
          Back to Home
        </Link>
      </div>
    );
  }

  const store = product.store || {};
  const discountPrice = product.discountPrice || product.price * 1.25; // Mocking discount if not present
  const totalBundlePrice = product.price + MOCK_BUNDLE.reduce((acc, item) => acc + item.price, 0);

  return (
    <div className="max-w-7xl mx-auto px-4 lg:px-8 mt-4 mb-20 font-sans selection:bg-gray-900 selection:text-white">
      <Toast message={toastMessage} visible={toastVisible} />

      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-[10px] text-gray-400 font-black mb-6 uppercase tracking-[0.2em]">
        <Link href="/" className="hover:text-gray-900 transition-colors">Home</Link>
        <ChevronRight size={10} />
        <Link href={`/?category=${encodeURIComponent(product.category?.name || '')}`} className="hover:text-gray-900 transition-colors">
          {product.category?.name || 'Category'}
        </Link>
        <ChevronRight size={10} />
        <span className="text-gray-900 line-clamp-1">{product.name}</span>
      </div>

      <div className="flex flex-col lg:flex-row gap-16 border-b border-gray-100 pb-16">

        {/* ── Left: Images & Store ─────────────────────────────────────────── */}
        <div className="lg:w-[52%] flex flex-col gap-8">
          <div className="flex gap-6">
            {/* Thumbnails */}
            <div className="hidden md:flex flex-col gap-3 w-24 shrink-0">
              {product.images?.map((img: string, idx: number) => (
                <div
                  key={idx}
                  onClick={() => { setMainImage(img); setSelectedColorIdx(idx); }}
                  className={`w-24 h-24 rounded-3xl overflow-hidden border-2 cursor-pointer transition-all duration-500
                    ${mainImage === img ? 'border-gray-900 shadow-2xl scale-105' : 'border-transparent bg-gray-50 hover:border-gray-200'}`}
                >
                  <Image src={img} alt={`view ${idx + 1}`} className="w-full h-full object-cover" width={200} height={200} />
                </div>
              ))}
            </div>

            {/* Main Image */}
            <div className="flex-1 bg-white rounded-[3rem] overflow-hidden relative flex items-center justify-center border border-gray-100 h-[500px] lg:h-[650px] shadow-2xl shadow-gray-200/40 group">
              <Image
                src={mainImage}
                alt={product.name}
                width={1200}
                height={1200}
                className="w-full h-full object-cover transition-all duration-1000 group-hover:scale-110"
                priority
              />
              <div className="absolute top-6 left-6">
                {product.isFlashSale && (
                  <span className="bg-rose-500 text-white px-4 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest shadow-xl shadow-rose-200">
                    Flash Sale
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Store Info Card (Enhanced Row Layout) */}
          <div className="bg-white rounded-[2.5rem] p-8 flex flex-col gap-8 border border-gray-100 shadow-sm">
            <div className="flex items-center justify-between flex-wrap gap-6">
              <div className="flex items-center gap-5">
                <div className="w-16 h-16 bg-gray-900 text-white rounded-[1.5rem] flex items-center justify-center font-black text-2xl shadow-2xl shadow-gray-200 ring-4 ring-gray-50">
                  {store.name?.[0].toUpperCase()}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <Link href={`/store/${store._id}`} className="font-black text-xl text-gray-900 hover:text-gray-600 transition tracking-tight">
                      {store.name}
                    </Link>
                    <CheckCircle2 size={18} className="text-blue-500 fill-blue-500 text-white" />
                  </div>
                  <p className="text-[10px] font-bold text-green-500 uppercase tracking-widest mt-1 flex items-center gap-1">
                    <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" /> Online
                  </p>
                </div>
              </div>
              <div className="flex gap-3">
                <button className="px-6 py-3 bg-white border border-gray-200 text-gray-900 rounded-2xl text-xs font-black hover:bg-gray-50 transition shadow-sm active:scale-95">Follow</button>
                <Link href={`/store/${store._id}`} className="px-6 py-3 bg-gray-900 text-white rounded-2xl text-xs font-black hover:bg-gray-800 transition shadow-xl shadow-gray-200 active:scale-95">Visit Store</Link>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 pt-8 border-t border-gray-50">
              <div className="text-center">
                <div className="flex items-center justify-center gap-1 text-gray-900 font-black mb-1">
                  <Star size={14} className="fill-yellow-500 text-yellow-500" /> 98%
                </div>
                <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">Rating Store</p>
              </div>
              <div className="text-center border-x border-gray-100">
                <div className="text-gray-900 font-black mb-1">Tangerang</div>
                <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">Location Store</p>
              </div>
              <div className="text-center">
                <div className="text-gray-900 font-black mb-1">99%</div>
                <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">Chat Response</p>
              </div>
            </div>
          </div>
        </div>

        {/* ── Right: Pricing & Actions ─────────────────────────────────────── */}
        <div className="lg:w-[48%] flex flex-col pt-4">
          <h1 className="text-4xl lg:text-5xl font-black text-gray-900 leading-tight mb-6 tracking-tight">
            {product.name}
          </h1>

          <div className="flex items-center gap-6 text-[10px] font-black text-gray-400 mb-10 uppercase tracking-[0.2em]">
            <span className="flex items-center text-yellow-500">
              <Star size={14} className="fill-yellow-500 mr-1.5" />
              <span className="text-gray-900">{product.rating?.toFixed(1) || '4.8'}</span>
            </span>
            <span className="text-gray-100">|</span>
            <span>128 Reviews</span>
            <span className="text-gray-100">|</span>
            <span className="text-gray-900">Sold: {product.inventory > 50 ? '100+' : '20+'}</span>
          </div>

          {/* Price */}
          <div className="mb-12">
            <div className="flex items-baseline gap-4 mb-2">
              <span className="text-5xl font-black text-gray-900 tracking-tighter">
                Rp {product.price?.toLocaleString()}
              </span>
            </div>
            {discountPrice > product.price && (
              <div className="flex items-center gap-3">
                <span className="text-xl text-gray-300 line-through font-bold">Rp {Math.round(discountPrice).toLocaleString()}</span>
                <span className="text-rose-500 font-black text-sm">
                  {Math.round((1 - product.price / discountPrice) * 100)}% OFF
                </span>
              </div>
            )}
          </div>

          {/* Color Select (Thumbnails) */}
          <div className="mb-10">
            <label className="block text-[11px] font-black text-gray-400 uppercase tracking-widest mb-4">Select Color</label>
            <div className="flex gap-3">
              {product.images?.slice(0, 2).map((img: string, idx: number) => (
                <button
                  key={idx}
                  onClick={() => { setMainImage(img); setSelectedColorIdx(idx); }}
                  className={`w-16 h-16 rounded-2xl overflow-hidden border-2 transition-all p-1
                            ${selectedColorIdx === idx ? 'border-gray-900 shadow-xl' : 'border-gray-100 opacity-60 hover:opacity-100'}`}
                >
                  <Image src={img} alt="color" width={100} height={100} className="w-full h-full object-cover rounded-xl" />
                </button>
              ))}
            </div>
          </div>

          {/* Size Select */}
          <div className="mb-12">
            <div className="flex items-center justify-between mb-4">
              <span className="font-black text-[11px] text-gray-400 uppercase tracking-widest">Select Size</span>
              <button className="text-[10px] font-bold text-gray-400 hover:text-gray-900 underline underline-offset-4 decoration-gray-200 uppercase tracking-widest">Size Help</button>
            </div>
            <div className="grid grid-cols-6 gap-3">
              {['S', 'M', 'L', 'XL', '2XL', '3XL'].map(size => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`py-4 rounded-2xl text-sm font-black transition-all duration-300 ${selectedSize === size
                    ? 'bg-gray-900 text-white shadow-2xl scale-105'
                    : 'border-2 border-transparent bg-gray-50 text-gray-400 hover:bg-white hover:border-gray-200'
                    }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col gap-4 mb-4 mt-auto">
            <button
              onClick={handleBuyNow}
              className="w-full py-6 bg-gray-900 hover:bg-gray-800 text-white rounded-[1.5rem] font-black text-sm tracking-widest uppercase transition-all shadow-2xl shadow-gray-200 active:scale-[0.98] cursor-pointer group"
            >
              Buy this item
            </button>
            <button
              onClick={handleAddToCart}
              className="w-full py-6 bg-white border-2 border-gray-100 text-gray-900 rounded-[1.5rem] font-black text-sm tracking-widest uppercase transition-all hover:border-gray-900 active:scale-[0.98] cursor-pointer"
            >
              Add to Bag
            </button>
          </div>

          {/* Secondary Actions */}
          <div className="grid grid-cols-3 gap-2 py-8 mt-4 border-t border-gray-50">
            <button className="flex items-center justify-center gap-2 font-black text-gray-400 hover:text-gray-900 transition text-[10px] uppercase tracking-widest">
              <MessageSquare size={16} /> Chat
            </button>
            <button
              onClick={() => { setIsWishlisted(prev => !prev); showToast(isWishlisted ? 'Removed from wishlist' : 'Added to wishlist!'); }}
              className={`flex items-center justify-center gap-2 font-black transition text-[10px] uppercase tracking-widest ${isWishlisted ? 'text-rose-500' : 'text-gray-400 hover:text-rose-500'}`}
            >
              <Heart size={16} className={isWishlisted ? 'fill-rose-500' : ''} /> Wishlist
            </button>
            <button onClick={handleShare} className="flex items-center justify-center gap-2 font-black text-gray-400 hover:text-gray-900 transition text-[10px] uppercase tracking-widest">
              <Share2 size={16} /> Share
            </button>
          </div>
        </div>
      </div>

      {/* ── Navigation Tabs ──────────────────────────────────────────────── */}
      <div className="sticky top-0 z-40 bg-white/80 backdrop-blur-xl border-b border-gray-100 mb-16 overflow-x-auto">
        <div className="flex gap-8 py-6">
          {[
            { id: 'description', label: 'Description' },
            { id: 'styling', label: 'Styling Ideas' },
            { id: 'reviews', label: 'Review' },
            { id: 'bestseller', label: 'Best Seller' },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => handleTabClick(tab.id as any)}
              className={`whitespace-nowrap text-[11px] font-black uppercase tracking-[0.2em] relative py-2 transition-all
                        ${activeTab === tab.id ? 'text-gray-900' : 'text-gray-400 hover:text-gray-600'}`}
            >
              {tab.label}
              {activeTab === tab.id && <div className="absolute bottom-0 left-0 w-full h-0.5 bg-gray-900 rounded-full" />}
            </button>
          ))}
        </div>
      </div>

      {/* ── Descriptions & Content ───────────────────────────────────────── */}
      <div className="space-y-32">

        {/* Section: Description */}
        <section ref={descriptionRef} className="scroll-mt-32">
          <h2 className="text-3xl font-black text-gray-900 mb-10 tracking-tight">Product Details</h2>
          <div className="max-w-4xl">
            <p className="text-lg text-gray-500 leading-relaxed font-medium mb-12">
              This {product.name} is designed for maximum comfort and style. {product.description} Built with moisture-wicking and sun protection technology, it's perfect both on and off the course.
            </p>
            <div className="grid md:grid-cols-1 gap-4 max-w-2xl">
              {MOCK_SPECS.map(spec => (
                <div key={spec.label} className="flex py-3 border-b border-gray-100 text-sm">
                  <span className="w-48 text-gray-400 font-bold uppercase tracking-widest text-[10px] py-1">{spec.label}</span>
                  <span className="flex-1 text-gray-900 font-black">{spec.value}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section: Styling Ideas (Bundle) */}
        <section ref={stylingRef} className="scroll-mt-32">
          <div className="flex items-center justify-between mb-10">
            <h2 className="text-3xl font-black text-gray-900 tracking-tight">Styling Ideas</h2>
            <button className="text-[10px] font-black text-gray-400 uppercase tracking-widest hover:text-gray-900">See more</button>
          </div>
          <div className="bg-gray-50 rounded-[3rem] p-10 border border-gray-100 flex flex-col lg:flex-row gap-12 items-center">
            <div className="flex-1 flex items-center gap-6 overflow-x-auto pb-4 lg:pb-0">
              <div className="w-40 h-52 shrink-0 bg-white rounded-3xl overflow-hidden border border-gray-200 p-2">
                <Image src={mainImage} alt="main" width={200} height={200} className="w-full h-full object-cover rounded-2xl" />
              </div>
              <Plus className="text-gray-300 shrink-0" />
              {MOCK_BUNDLE.map(item => (
                <div key={item.id} className="flex gap-4 items-center">
                  <div className="w-40 h-52 shrink-0 bg-white rounded-3xl overflow-hidden border border-gray-200 p-2 flex flex-col group cursor-pointer transition-all hover:shadow-xl">
                    <div className="h-32 rounded-2xl overflow-hidden mb-3">
                      <Image src={item.image} alt={item.name} width={200} height={200} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                    </div>
                    <h4 className="text-[10px] font-black text-gray-900 line-clamp-1 mb-1 px-1 uppercase tracking-tight">{item.name}</h4>
                    <p className="text-sm font-black text-gray-900 px-1">Rp {item.price.toLocaleString()}</p>
                  </div>
                  <Plus className="last:hidden text-gray-300 shrink-0" />
                </div>
              ))}
            </div>
            <div className="w-full lg:w-72 shrink-0 p-8 bg-white rounded-[2rem] border border-gray-200 shadow-xl shadow-gray-200/50">
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Total Bundle</p>
              <div className="text-3xl font-black text-gray-900 mb-2 tracking-tighter">Rp {totalBundlePrice.toLocaleString()}</div>
              <p className="text-[10px] font-bold text-green-500 mb-6 uppercase tracking-widest">Save Rp 87,500 with bundle</p>
              <button onClick={() => showToast('Bundle added to bag!')} className="w-full py-4 bg-gray-900 text-white rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-gray-800 transition shadow-xl active:scale-95">Add to Bag</button>
            </div>
          </div>
        </section>

        {/* Section: Reviews */}
        <section ref={reviewsRef} className="scroll-mt-32">
          <h2 className="text-3xl font-black text-gray-900 mb-10 tracking-tight">Customer Reviews</h2>
          <div className="grid lg:grid-cols-12 gap-12">
            {/* Review Analytics */}
            <div className="lg:col-span-4 bg-white p-8 rounded-3xl border border-gray-100 flex flex-col items-center">
              <div className="w-24 h-24 rounded-full border-[6px] border-gray-100 flex items-center justify-center mb-4 relative">
                <span className="text-4xl font-black text-gray-900">4.8</span>
                <div className="absolute -bottom-2 bg-gray-900 text-white px-2 py-0.5 rounded-md text-[8px] font-black">TOP RATED</div>
              </div>
              <p className="text-[11px] font-black text-gray-400 uppercase tracking-widest mb-1">95% of buyers are satisfied</p>
              <div className="flex items-center gap-1 mb-10">
                {[1, 2, 3, 4, 5].map(s => <Star key={s} size={12} className="fill-yellow-500 text-yellow-500" />)}
              </div>
              {/* Bars */}
              <div className="w-full space-y-3">
                {[5, 4, 3, 2, 1].map(r => (
                  <div key={r} className="flex items-center gap-3">
                    <span className="text-[10px] font-black w-2">{r}</span>
                    <div className="flex-1 h-1.5 bg-gray-50 rounded-full overflow-hidden">
                      <div className="h-full bg-gray-900 rounded-full" style={{ width: `${r === 5 ? 85 : r === 4 ? 10 : 2}%` }} />
                    </div>
                    <span className="text-[10px] font-bold text-gray-300 w-6">{r === 5 ? 122 : r === 4 ? 32 : 1}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Review List & Tags */}
            <div className="lg:col-span-8">
              <div className="flex flex-wrap gap-2 mb-8">
                {REVIEW_TAGS.map(tag => (
                  <button key={tag} className="px-5 py-2.5 text-black rounded-xl border border-gray-100 bg-gray-50 text-[10px] font-black uppercase tracking-widest hover:border-gray-900 transition">
                    {tag}
                  </button>
                ))}
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                {[1, 2].map(r => (
                  <div key={r} className="p-8 bg-white rounded-[2rem] border border-gray-100 shadow-sm transition-all hover:shadow-xl hover:-translate-y-1">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex gap-1">
                        {[1, 2, 3, 4, 5].map(s => <Star key={s} size={10} className="fill-yellow-500 text-yellow-500" />)}
                      </div>
                      <span className="text-[10px] font-bold text-gray-300">{r === 1 ? '08 August 2023' : '15 July 2023'}</span>
                    </div>
                    <h4 className="font-black text-sm text-gray-900 mb-2 uppercase tracking-tight">{r === 1 ? 'Mix match this shirts!' : 'Cool as a cucumber'}</h4>
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4">Color: Black • Size: 3L</p>
                    <p className="text-sm text-gray-500 font-medium leading-relaxed mb-6">
                      {r === 1
                        ? "They are so nice, definitely buy this garbage, they give you peer quality rugs, its etc and dont make you cry except of that, you want to order it but try thank you for sample."
                        : "The fabric is made of polyester and it feels so nice too. It's cool up for a formal event even for a party or club thing too. It's so nice to put it in a dryer it doesn't shrink and it doesn't look bad at all. The gray color is great for me, no too dark or light."
                      }
                    </p>
                    <div className="flex items-center gap-4 text-gray-400">
                      <button className="flex items-center gap-1.5 text-[10px] font-black uppercase hover:text-gray-900"><Plus size={12} /> 22</button>
                      <button className="flex items-center gap-1.5 text-[10px] font-black uppercase hover:text-gray-900 rotate-180"><Plus size={12} /> 0</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Section: Best Seller */}
        <section ref={bestsellerRef} className="scroll-mt-32">
          <div className="flex items-center justify-between mb-10">
            <h2 className="text-3xl font-black text-gray-900 tracking-tight">Best Seller</h2>
            <div className="flex gap-2">
              <button className="w-10 h-10 border border-gray-200 rounded-xl flex items-center justify-center text-gray-400 hover:bg-gray-50"><Link href={`/store/${store._id}`}><ChevronRight className="rotate-180" size={16} /></Link></button>
              <button className="w-10 h-10 bg-gray-900 text-white rounded-xl flex items-center justify-center hover:bg-gray-800"><ChevronRight size={16} /></button>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {MOCK_BEST_SELLERS.map((item, idx) => (
              <ProductCard key={item._id} product={item} rank={idx + 1} />
            ))}
          </div>
        </section>

      </div>
    </div>
  );
}
