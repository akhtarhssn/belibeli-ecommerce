'use client';

import { useAuth } from '@/context/AuthContext';
import { ShoppingBag, Calendar, CreditCard, ChevronRight, Package, Truck, CheckCircle } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { api } from '@/lib/api';

const statusIcons = {
  Pending: { icon: Package, color: 'text-orange-500', bg: 'bg-orange-50' },
  Processing: { icon: Truck, color: 'text-blue-500', bg: 'bg-blue-50' },
  Shipped: { icon: Truck, color: 'text-indigo-500', bg: 'bg-indigo-50' },
  Delivered: { icon: CheckCircle, color: 'text-green-500', bg: 'bg-green-50' },
  Cancelled: { icon: ShoppingBag, color: 'text-red-500', bg: 'bg-red-50' },
};

export default function OrdersPage() {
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
    <div className="max-w-6xl mx-auto space-y-10 py-4">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-4xl font-black text-gray-900 tracking-tight">My Orders</h1>
          <p className="text-gray-500 font-medium mt-1">Track and manage your order history.</p>
        </div>
        <div className="flex items-center gap-2 text-sm font-bold text-gray-400 bg-white px-4 py-2 rounded-xl border border-gray-100 shadow-sm">
          <ShoppingBag size={16} />
          {orders.length} Total Orders
        </div>
      </div>

      {/* Orders List */}
      <div className="space-y-6">
        {isLoading ? (
          [1, 2, 3].map(i => (
            <div key={i} className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm animate-pulse space-y-4">
              <div className="h-6 w-1/4 bg-gray-100 rounded-lg" />
              <div className="h-20 w-full bg-gray-50 rounded-2xl" />
            </div>
          ))
        ) : orders.length > 0 ? (
          orders.map((order) => {
            const status = statusIcons[order.status as keyof typeof statusIcons] || statusIcons.Pending;
            return (
              <div 
                key={order._id} 
                className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm hover:shadow-xl hover:shadow-gray-200/50 transition-all duration-500 group"
              >
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-8">
                  <div className="flex items-center gap-6">
                    <div className={`w-14 h-14 ${status.bg} rounded-2xl flex items-center justify-center ${status.color}`}>
                      <status.icon size={28} />
                    </div>
                    <div>
                      <div className="flex items-center gap-3 mb-1">
                        <span className="text-sm font-black text-gray-900 uppercase tracking-tight">Order #{order._id.slice(-8).toUpperCase()}</span>
                        <span className={`text-[10px] font-black px-2 py-0.5 rounded-full uppercase tracking-widest ${status.bg} ${status.color}`}>
                          {order.status}
                        </span>
                      </div>
                      <div className="flex items-center gap-4 text-xs font-bold text-gray-400 uppercase tracking-widest">
                        <span className="flex items-center gap-1.5"><Calendar size={12} /> {new Date(order.createdAt).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                        <span className="flex items-center gap-1.5"><CreditCard size={12} /> Paid via Card</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-left lg:text-right">
                    <p className="text-2xl font-black text-gray-900 tracking-tighter">${order.totalPrice.toFixed(2)}</p>
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1">Total Amount</p>
                  </div>
                </div>

                {/* Items */}
                <div className="border-t border-gray-50 pt-8 flex flex-wrap gap-4">
                  {order.products.map((item: any, idx: number) => (
                    <div key={idx} className="flex items-center gap-4 bg-gray-50/50 p-4 rounded-2xl border border-gray-50 group/item hover:bg-white hover:border-gray-200 transition-all">
                      <div className="w-12 h-12 bg-white rounded-xl overflow-hidden border border-gray-100">
                        {item.product?.images?.[0] ? (
                          <img src={item.product.images[0]} alt={item.product.name} className="w-full h-full object-cover" />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-gray-300"><ShoppingBag size={20} /></div>
                        )}
                      </div>
                      <div>
                        <p className="text-xs font-black text-gray-900 line-clamp-1 w-32">{item.product?.name || 'Deleted Product'}</p>
                        <p className="text-[10px] font-bold text-gray-400">Qty: {item.quantity}</p>
                      </div>
                    </div>
                  ))}
                  <button className="flex-1 lg:flex-none flex items-center justify-center gap-2 px-6 py-4 bg-gray-50 text-gray-400 rounded-2xl font-bold text-xs hover:bg-gray-900 hover:text-white transition-all group-hover:bg-gray-900 group-hover:text-white">
                    Track Order <ChevronRight size={14} />
                  </button>
                </div>
              </div>
            );
          })
        ) : (
          <div className="bg-white p-20 rounded-[3rem] border border-dashed border-gray-200 text-center space-y-6">
            <div className="w-20 h-20 bg-gray-50 rounded-3xl flex items-center justify-center mx-auto text-gray-300">
              <ShoppingBag size={40} />
            </div>
            <div>
              <h3 className="text-2xl font-black text-gray-900 tracking-tight">No orders yet</h3>
              <p className="text-gray-400 font-medium max-w-xs mx-auto mt-2">Looks like you haven't made any purchases. Start exploring our premium collection.</p>
            </div>
            <Link 
              href="/" 
              className="inline-block px-8 py-4 bg-gray-900 text-white rounded-2xl font-black text-sm hover:scale-105 active:scale-95 transition-all shadow-xl shadow-gray-200"
            >
              Start Shopping
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
