'use client'

import Link from 'next/link';
import { useCart } from '@/context/CartContext';

export default function CartSidebar() {
  const { cartItems, cartCount, isCartOpen, closeCart, removeFromCart, updateQuantity } = useCart();

  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 bg-black/40 backdrop-blur-sm z-40 transition-opacity duration-300 ${
          isCartOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={closeCart}
      />

      {/* Sidebar Panel */}
      <aside
        className={`fixed top-0 right-0 h-full w-full sm:w-[420px] bg-white z-50 shadow-2xl flex flex-col transition-transform duration-300 ease-out ${
          isCartOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100">
          <div className="flex items-center gap-3">
            <h2 className="text-xl font-extrabold text-gray-900 tracking-tight">Your Bag</h2>
            {cartCount > 0 && (
              <span className="bg-gray-900 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                {cartCount}
              </span>
            )}
          </div>
          <button
            onClick={closeCart}
            className="w-9 h-9 rounded-full flex items-center justify-center text-gray-400 hover:text-gray-900 hover:bg-gray-100 transition"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M18 6L6 18M6 6l12 12"/>
            </svg>
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto py-4 px-6">
          {cartItems.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full gap-4 text-center">
              <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center text-4xl">
                🛒
              </div>
              <div>
                <p className="font-bold text-gray-900 mb-1">Your bag is empty</p>
                <p className="text-sm text-gray-500">Add items to get started</p>
              </div>
              <button
                onClick={closeCart}
                className="px-6 py-2.5 bg-gray-900 text-white rounded-xl font-bold text-sm hover:bg-gray-800 transition"
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              {cartItems.map(item => (
                <div key={item.id} className="flex gap-4 py-4 border-b border-gray-100 last:border-0">
                  {/* Image */}
                  <div className="w-20 h-20 bg-gray-100 rounded-xl overflow-hidden flex items-center justify-center shrink-0">
                    <img src={item.image} alt={item.title} className="w-full h-full object-cover mix-blend-multiply" />
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <h4 className="font-bold text-sm text-gray-900 line-clamp-2 leading-snug mb-1">{item.title}</h4>
                    <div className="flex items-center gap-2 text-xs text-gray-500 font-medium mb-2">
                      {item.size && <span className="bg-gray-100 px-2 py-0.5 rounded">Size: {item.size}</span>}
                      {item.color && <span className="bg-gray-100 px-2 py-0.5 rounded">{item.color}</span>}
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="font-extrabold text-gray-900">Rp{(item.price * item.quantity).toFixed(3)}</span>
                      {/* Quantity controls */}
                      <div className="flex items-center gap-1 border border-gray-200 rounded-lg overflow-hidden">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="w-7 h-7 flex items-center justify-center text-gray-600 hover:bg-gray-100 transition font-bold text-sm"
                        >
                          −
                        </button>
                        <span className="w-7 text-center text-sm font-bold text-gray-900">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="w-7 h-7 flex items-center justify-center text-gray-600 hover:bg-gray-100 transition font-bold text-sm"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Remove */}
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="self-start text-gray-300 hover:text-red-400 transition"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M3 6h18M19 6l-1 14H6L5 6M10 11v6M14 11v6M9 6V4h6v2"/>
                    </svg>
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {cartItems.length > 0 && (
          <div className="border-t border-gray-100 px-6 py-5 flex flex-col gap-3">
            <div className="flex justify-between items-center text-sm font-medium text-gray-600">
              <span>Subtotal</span>
              <span className="text-gray-900 font-bold">Rp{subtotal.toFixed(3)}</span>
            </div>
            <div className="flex justify-between items-center text-sm font-medium text-gray-600 mb-1">
              <span>Shipping</span>
              <span className="text-green-600 font-bold">Free</span>
            </div>
            <div className="flex justify-between items-center font-extrabold text-gray-900 text-lg border-t border-gray-100 pt-3">
              <span>Total</span>
              <span>Rp{subtotal.toFixed(3)}</span>
            </div>

            <Link
              href="/checkout"
              onClick={closeCart}
              className="w-full py-4 bg-gray-900 hover:bg-gray-800 text-white rounded-xl font-bold text-sm text-center transition shadow-lg active:scale-95"
            >
              Proceed to Checkout
            </Link>
            <button
              onClick={closeCart}
              className="w-full py-3 border-2 border-gray-200 hover:border-gray-400 text-gray-700 rounded-xl font-bold text-sm transition"
            >
              Continue Shopping
            </button>
          </div>
        )}
      </aside>
    </>
  );
}
