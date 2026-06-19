import Link from 'next/link';

interface StoreProps {
  store: {
    id: number;
    name: string;
    tagline: string;
    logo: string;
    products: string[];
    prices: string[];
    rating?: string;
    location?: string;
  };
}

export default function StoreCard({ store }: StoreProps) {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-pointer group">
      <div className="flex items-center gap-3 mb-5">
        <div className="w-12 h-12 rounded-xl bg-gray-900 text-white flex items-center justify-center font-black text-xl overflow-hidden relative border border-gray-200 shadow-sm">
          {store.logo}
          {/* Blue verification badge */}
          <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-blue-500 rounded-full border-2 border-white flex items-center justify-center">
            <svg className="w-2 h-2 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"/>
            </svg>
          </div>
        </div>
        <div className="flex-1">
          <h4 className="font-bold text-gray-900 text-[15px] leading-tight group-hover:text-gray-700 transition-colors">{store.name}</h4>
          <p className="text-xs text-gray-400 leading-tight mt-0.5 italic">&ldquo;{store.tagline}&rdquo;</p>
        </div>
        {store.rating && (
          <div className="text-xs font-bold text-yellow-600 bg-yellow-50 border border-yellow-100 px-2 py-1 rounded-lg flex items-center gap-1">
            ⭐ {store.rating}
          </div>
        )}
      </div>

      {/* Product thumbnails */}
      <div className="grid grid-cols-3 gap-2 mb-4">
        {store.products.map((p, i) => (
          <div key={i} className="flex flex-col gap-1 items-center">
            <div className="aspect-square w-full rounded-xl bg-gray-50 overflow-hidden flex items-center justify-center border border-gray-100 group-hover:border-gray-200 transition-colors">
              <img src={p} alt="product thumb" className="w-[85%] h-[85%] object-cover mix-blend-multiply" />
            </div>
            <span className="text-[10px] font-bold text-gray-700">Rp{store.prices[i]}</span>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between pt-3 border-t border-gray-100">
        {store.location && (
          <span className="text-xs text-gray-400 font-medium flex items-center gap-1">
            📍 {store.location}
          </span>
        )}
        <span className="text-xs font-bold text-gray-900 ml-auto flex items-center gap-1 group-hover:gap-2 transition-all">
          Visit Store
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M9 18l6-6-6-6"/></svg>
        </span>
      </div>
    </div>
  );
}
