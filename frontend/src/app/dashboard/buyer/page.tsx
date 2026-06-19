'use client';

import { useAuth } from '@/context/AuthContext';
import { ShoppingBag, Heart, User, MapPin, CreditCard } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { api } from '@/lib/api';

export default function BuyerDashboard() {
  const { user } = useAuth();
  const [orders, setOrders] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchOrders() {
      try {
        const result = await api.get('/orders/my-orders');
        setOrders(result.data);
      } catch (err) {
        console.error('Failed to fetch orders', err);
      } finally {
        setIsLoading(false);
      }
    }
    fetchOrders();
  }, []);

  return (
    <div className="space-y-8">
      {/* Profile Header */}
      <div className="bg-white p-8 rounded-[2rem] border border-gray-200 shadow-sm flex flex-col md:flex-row gap-8 items-center">
         <div className="w-24 h-24 bg-gray-900 rounded-3xl flex items-center justify-center text-white text-4xl font-black">
           {user?.email[0].toUpperCase()}
         </div>
         <div className="flex-1 text-center md:text-left">
            <h3 className="text-3xl font-black text-gray-900 tracking-tight mb-1">{user?.email.split('@')[0]}</h3>
            <p className="text-gray-500 font-medium mb-4">{user?.email}</p>
            <div className="flex flex-wrap justify-center md:justify-start gap-4">
               <div className="flex items-center gap-2 px-4 py-2 bg-gray-50 rounded-xl text-xs font-bold text-gray-600 border border-gray-100">
                  <MapPin size={14} /> NYC, New York
               </div>
               <div className="flex items-center gap-2 px-4 py-2 bg-gray-50 rounded-xl text-xs font-bold text-gray-600 border border-gray-100">
                  <CreditCard size={14} /> Visa **** 4242
               </div>
            </div>
         </div>
         <button className="px-6 py-3 bg-gray-900 text-white rounded-xl font-bold text-sm hover:bg-gray-800 transition-colors">
           Edit Profile
         </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
         {/* Order History */}
         <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center justify-between">
               <h3 className="text-xl font-black text-gray-900 tracking-tight">Recent Orders</h3>
               <Link href="/dashboard/buyer/orders" className="text-sm font-bold text-gray-400 hover:text-gray-900 tracking-tight transition-colors">View All</Link>
            </div>
            
            <div className="space-y-4">
              {isLoading ? (
                [1, 2].map(i => <div key={i} className="h-24 bg-gray-100 rounded-2xl animate-pulse" />)
              ) : orders.length > 0 ? (
                orders.map((order) => (
                  <div key={order._id} className="bg-white p-6 rounded-3xl border border-gray-200 shadow-sm flex items-center justify-between">
                    <div className="flex items-center gap-4">
                       <div className="p-3 bg-gray-50 rounded-2xl text-gray-400">
                          <ShoppingBag size={24} />
                       </div>
                       <div>
                          <p className="text-sm font-black text-gray-900">Order #{order._id.slice(-6).toUpperCase()}</p>
                          <p className="text-xs text-gray-500 font-medium">{new Date(order.createdAt).toLocaleDateString()}</p>
                       </div>
                    </div>
                    <div className="text-right">
                       <p className="text-sm font-black text-gray-900">${order.totalPrice}</p>
                       <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-tighter ${
                         order.status === 'Delivered' ? 'bg-green-100 text-green-600' : 'bg-orange-100 text-orange-600'
                       }`}>
                         {order.status}
                       </span>
                    </div>
                  </div>
                ))
              ) : (
                <div className="bg-white p-12 rounded-3xl border border-dashed border-gray-300 text-center">
                   <p className="text-gray-400 font-bold">No orders yet. Start shopping!</p>
                   <Link href="/" className="inline-block mt-4 text-gray-900 font-black underline underline-offset-4">Explore Products</Link>
                </div>
              )}
            </div>
         </div>

         {/* Stats/Sidebar */}
         <div className="space-y-6">
            <h3 className="text-xl font-black text-gray-900 tracking-tight">Personal Stats</h3>
            <div className="grid grid-cols-1 gap-4">
               <div className="bg-gray-900 p-6 rounded-3xl text-white shadow-xl shadow-gray-200">
                  <Heart className="mb-4 text-rose-400 fill-rose-400" size={24} />
                  <p className="text-gray-400 text-xs font-bold uppercase tracking-widest mb-1">Items Liked</p>
                  <h4 className="text-3xl font-black tracking-tighter">12</h4>
               </div>
               <div className="bg-white p-6 rounded-3xl border border-gray-200 shadow-sm">
                  <ShoppingBag className="mb-4 text-gray-900" size={24} />
                  <p className="text-gray-500 text-xs font-bold uppercase tracking-widest mb-1">Wallet Credit</p>
                  <h4 className="text-3xl font-black text-gray-900 tracking-tighter">$450.00</h4>
               </div>
            </div>
         </div>
      </div>
    </div>
  );
}
