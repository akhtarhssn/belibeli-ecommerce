import Link from "next/link";
import { products } from "@/data/mockData";

export default function CartPage() {
  const cartItems = products.slice(0, 2); // Mock some items
  
  return (
    <div className="max-w-7xl mx-auto px-4 lg:px-8 mt-10 mb-24">
      <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight mb-8">Your Shopping Cart</h1>
      
      <div className="flex flex-col lg:flex-row gap-8">
        
        {/* Cart Items */}
        <div className="lg:w-2/3 flex flex-col gap-4">
          {cartItems.map((item) => (
            <div key={item.id} className="flex gap-6 p-6 bg-white border border-gray-200 rounded-3xl shadow-sm">
              <div className="w-32 h-32 bg-gray-100 rounded-2xl overflow-hidden shrink-0 flex items-center justify-center p-2 border border-gray-100">
                <img src={item.image} alt={item.title} className="w-full h-full object-contain mix-blend-multiply" />
              </div>
              
              <div className="flex flex-col flex-1">
                <div className="flex justify-between items-start">
                   <div>
                      <h3 className="font-bold text-gray-900 text-lg line-clamp-2 leading-snug">{item.title}</h3>
                      <p className="text-gray-500 font-medium text-sm mt-1">Size: L | Color: Black</p>
                   </div>
                   <div className="text-xl font-extrabold text-gray-900 shrink-0 ml-4">Rp{item.price.toFixed(3)}</div>
                </div>
                
                <div className="mt-auto flex items-center justify-between">
                  {/* Quantity Control */}
                  <div className="flex items-center gap-4 bg-gray-50 border border-gray-200 rounded-xl px-4 py-2">
                    <button className="text-gray-500 hover:text-gray-900 font-bold transition-colors">-</button>
                    <span className="font-bold text-gray-900 w-4 text-center text-sm">1</span>
                    <button className="text-gray-500 hover:text-gray-900 font-bold transition-colors">+</button>
                  </div>
                  
                  {/* Remove action */}
                  <button className="text-sm font-bold text-red-500 hover:text-red-600 transition-colors bg-red-50 hover:bg-red-100 px-4 py-2 rounded-xl">
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary */}
        <div className="lg:w-1/3">
           <div className="bg-white p-8 rounded-3xl border border-gray-200 shadow-sm sticky top-24">
             <h2 className="text-xl font-bold text-gray-900 mb-6 pb-4 border-b border-gray-100">Order Summary</h2>
             
             <div className="flex flex-col gap-4 mb-6 text-sm">
                <div className="flex justify-between items-center text-gray-600 font-medium">
                  <span>Subtotal</span>
                  <span className="text-gray-900 font-bold">Rp454.000</span>
                </div>
                <div className="flex justify-between items-center text-gray-600 font-medium">
                  <span>Shipping</span>
                  <span className="text-green-500 font-bold">Free</span>
                </div>
             </div>
             
             <div className="flex justify-between items-end border-t border-gray-200 pt-6 mb-8">
               <span className="font-bold text-gray-900 text-lg">Total</span>
               <span className="text-3xl font-extrabold text-gray-900 tracking-tight">Rp454.000</span>
             </div>
             
             <Link href="/checkout" className="w-full flex justify-center py-4 bg-gray-900 hover:bg-gray-800 text-white rounded-xl font-bold text-sm shadow-lg mb-4 transition-transform active:scale-95">
               Proceed to Checkout
             </Link>
             
             <Link href="/" className="block text-center text-sm font-bold text-gray-500 hover:text-gray-900 underline decoration-gray-300 underline-offset-4 transition-colors">
               Continue Shopping
             </Link>
           </div>
        </div>

      </div>
    </div>
  );
}
