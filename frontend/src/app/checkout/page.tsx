'use client';

import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { loadStripe } from '@stripe/stripe-js';
import { Elements } from '@stripe/react-stripe-js';
import CheckoutForm from "@/components/checkout/CheckoutForm";

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY as string);

export default function CheckoutPage() {
    const { cartItems } = useCart();
    const subtotal = cartItems.reduce((acc, curr) => acc + (curr.price * curr.quantity), 0);

    return (
        <div className="max-w-7xl mx-auto px-4 lg:px-8 mt-10 mb-24 text-black">
            <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight mb-8">Checkout</h1>

            <div className="flex flex-col lg:flex-row gap-10">

                {/* Left Column: Forms */}
                <div className="lg:w-2/3 flex flex-col gap-8">

                    {/* Shipping Form */}
                    <div className="bg-white p-8 rounded-3xl border border-gray-200 shadow-sm">
                        <h2 className="text-xl font-bold text-gray-900 mb-6">Shipping Information</h2>
                        <form className="grid grid-cols-2 gap-5">
                            <div className="col-span-1">
                                <label className="block text-sm font-bold text-gray-700 mb-2">First Name</label>
                                <input type="text" required className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 outline-none focus:ring-2 focus:ring-gray-900 text-sm" placeholder="John" />
                            </div>
                            <div className="col-span-1">
                                <label className="block text-sm font-bold text-gray-700 mb-2">Last Name</label>
                                <input type="text" required className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 outline-none focus:ring-2 focus:ring-gray-900 text-sm" placeholder="Doe" />
                            </div>
                            <div className="col-span-2">
                                <label className="block text-sm font-bold text-gray-700 mb-2">Email Address</label>
                                <input type="email" required className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 outline-none focus:ring-2 focus:ring-gray-900 text-sm" placeholder="john@example.com" />
                            </div>
                            <div className="col-span-2">
                                <label className="block text-sm font-bold text-gray-700 mb-2">Street Address</label>
                                <input type="text" required className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 outline-none focus:ring-2 focus:ring-gray-900 text-sm" placeholder="123 Fashion Ave" />
                            </div>
                            <div className="col-span-1">
                                <label className="block text-sm font-bold text-gray-700 mb-2">City</label>
                                <input type="text" required className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 outline-none focus:ring-2 focus:ring-gray-900 text-sm" placeholder="New York" />
                            </div>
                            <div className="col-span-1">
                                <label className="block text-sm font-bold text-gray-700 mb-2">Postal Code</label>
                                <input type="text" required className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 outline-none focus:ring-2 focus:ring-gray-900 text-sm" placeholder="10001" />
                            </div>
                        </form>
                    </div>

                    {/* Stripe Elements wrapper */}
                    <Elements stripe={stripePromise}>
                        <CheckoutForm subtotal={subtotal} />
                    </Elements>

                </div>

                {/* Right Column: Order Summary */}
                <div className="lg:w-1/3">
                    <div className="bg-white p-8 rounded-3xl border border-gray-200 shadow-sm sticky top-24">
                        <h2 className="text-xl font-bold text-gray-900 mb-6 pb-4 border-b border-gray-100">Order Summary</h2>

                        {/* Item List */}
                        <div className="flex flex-col gap-4 mb-6 border-b border-gray-100 pb-6 max-h-[400px] overflow-y-auto hide-scrollbar">
                            {cartItems.map((item) => (
                                <div key={item.id} className="flex gap-4">
                                    <div className="w-16 h-16 bg-gray-100 rounded-xl overflow-hidden flex items-center justify-center shrink-0">
                                        <img src={item.image} alt={item.title} className="w-full h-full object-cover mix-blend-multiply" />
                                    </div>
                                    <div className="flex-1 flex flex-col justify-center">
                                        <h4 className="font-bold text-sm text-gray-900 line-clamp-1">{item.title}</h4>
                                        <div className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Qty: {item.quantity}</div>
                                        <div className="text-sm font-black text-gray-900 mt-1">${(item.price * item.quantity).toLocaleString()}</div>
                                    </div>
                                </div>
                            ))}
                            {cartItems.length === 0 && (
                                <p className="text-center py-4 text-gray-400 font-bold">Your cart is empty.</p>
                            )}
                        </div>

                        <div className="flex flex-col gap-4 mb-6 text-sm">
                            <div className="flex justify-between items-center text-gray-600 font-medium">
                                <span>Subtotal</span>
                                <span className="text-gray-900 font-black">${subtotal.toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between items-center text-gray-600 font-medium">
                                <span>Shipping</span>
                                <span className="text-green-500 font-black tracking-widest text-[10px] uppercase">Free</span>
                            </div>
                        </div>

                        <div className="flex justify-between items-end border-t border-gray-200 pt-6 mb-8">
                            <span className="font-bold text-gray-900 text-lg">Total</span>
                            <span className="text-3xl font-extrabold text-gray-900 tracking-tight">${subtotal.toLocaleString()}</span>
                        </div>

                        <p className="text-xs text-center text-gray-500 font-medium leading-relaxed">
                            By placing your order, you agree to our <Link href="#" className="underline">Terms of Service</Link> and <Link href="#" className="underline">Privacy Policy</Link>.
                        </p>
                    </div>
                </div>

            </div>
        </div>
    );
}
