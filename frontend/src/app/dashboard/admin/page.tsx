'use client';

import { useEffect, useState } from 'react';
import { api } from '@/lib/api';
import { Store, ShoppingBag, Users, DollarSign } from 'lucide-react';

export default function AdminDashboard() {
  const [stats, setStats] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchStats() {
      try {
        const result = await api.get('/dashboard/stats');
        setStats(result.data);
      } catch (err) {
        console.error('Failed to fetch stats', err);
      } finally {
        setIsLoading(false);
      }
    }
    fetchStats();
  }, []);

  if (isLoading) {
    return <div className="animate-pulse space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[1, 2, 3, 4].map(i => <div key={i} className="h-32 bg-gray-100 rounded-3xl" />)}
      </div>
      <div className="h-64 bg-gray-100 rounded-3xl" />
    </div>;
  }

  const statCards = [
    { name: 'Total Revenue', value: `$${stats?.revenue?.toLocaleString()}`, icon: DollarSign, color: 'bg-green-100 text-green-600' },
    { name: 'Total Orders', value: stats?.orders, icon: ShoppingBag, color: 'bg-blue-100 text-blue-600' },
    { name: 'Active Stores', value: stats?.stores, icon: Store, color: 'bg-purple-100 text-purple-600' },
    { name: 'Total Users', value: stats?.users, icon: Users, color: 'bg-orange-100 text-orange-600' },
  ];

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((card) => (
          <div key={card.name} className="bg-white p-6 rounded-3xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <div className={`p-3 rounded-2xl ${card.color}`}>
                <card.icon size={24} />
              </div>
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">+12.5%</span>
            </div>
            <p className="text-gray-500 font-bold text-xs uppercase tracking-wider mb-1">{card.name}</p>
            <h3 className="text-3xl font-black text-gray-900 tracking-tight">{card.value}</h3>
          </div>
        ))}
      </div>

      <div className="bg-white p-8 rounded-3xl border border-gray-200 shadow-sm">
        <h3 className="text-xl font-black text-gray-900 tracking-tight mb-6">Recent Platform Activity</h3>
        <div className="space-y-4">
           {/* Placeholder for activity list */}
           {[1, 2, 3].map(i => (
             <div key={i} className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl border border-gray-100">
               <div className="flex items-center gap-4">
                 <div className="h-10 w-10 bg-gray-200 rounded-xl" />
                 <div>
                    <p className="text-sm font-bold text-gray-900">New Store registered: "Tech Haven"</p>
                    <p className="text-xs text-gray-500 font-medium">2 hours ago</p>
                 </div>
               </div>
               <button className="px-4 py-2 bg-white border border-gray-200 rounded-lg text-xs font-bold hover:bg-gray-100 transition-colors">View Details</button>
             </div>
           ))}
        </div>
      </div>
    </div>
  );
}
