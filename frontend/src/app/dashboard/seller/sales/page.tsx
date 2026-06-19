'use client';

import { 
  TrendingUp, TrendingDown, ArrowUpRight, MoreHorizontal
} from 'lucide-react';
import DashboardHeader from '@/components/dashboard/DashboardHeader';

import { useState, useEffect } from 'react';
import { api } from '@/lib/api';

export default function SalesPage() {
  const [stats, setStats] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchStats() {
      try {
        const res = await api.get('/dashboard/stats');
        setStats(res.data);
      } catch (err) {
        console.error('Failed to fetch stats', err);
      } finally {
        setIsLoading(false);
      }
    }
    fetchStats();
  }, []);

  const statCards = [
    { name: 'Total Reven', value: stats ? `$${stats.revenue.toLocaleString()}` : '$0', trend: '+3.1%', positive: true },
    { name: 'Total Customer', value: stats?.customers || '0', trend: '+5.1%', positive: true },
    { name: 'Total Transaction', value: stats?.orders || '0', trend: '-5.1%', positive: false },
    { name: 'Total Product', value: stats?.products || '0', trend: '+5.1%', positive: true },
  ];

  const topProducts = stats?.topProductsList || [];
  const prod1 = topProducts[0] || { name: 'Product 01', sales: 0, revenue: 0 };
  const prod2 = topProducts[1] || { name: 'Product 02', sales: 0, revenue: 0 };
  const totalTopRevenue = prod1.revenue + prod2.revenue || 1; // prevent div by zero
  const p1pct = Math.round((prod1.revenue / totalTopRevenue) * 100);
  const p2pct = Math.round((prod2.revenue / totalTopRevenue) * 100);

  return (
    <div className="max-w-[1400px] mx-auto pb-10">
      <DashboardHeader title="Sales" storeName={stats?.storeName} />

      {/* Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        {statCards.map((card, idx) => (
          <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-between h-36">
            <div className="flex justify-between items-center">
              <h3 className="text-sm font-bold text-gray-900">{card.name}</h3>
              <MoreHorizontal size={18} className="text-gray-400 cursor-pointer" />
            </div>
            <div className="flex items-end justify-between">
              <p className="text-3xl font-bold text-gray-900">{card.value}</p>
              <div className="flex flex-col items-end">
                 <span className={`flex items-center text-xs font-bold ${card.positive ? 'text-gray-900' : 'text-rose-500'}`}>
                   {card.positive ? <ArrowUpRight size={14} className="mr-0.5" /> : <TrendingDown size={14} className="mr-0.5" />} 
                   {card.trend}
                 </span>
                 <span className="text-[10px] text-gray-400 font-medium mt-0.5">From last week</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Main Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-6">
        {/* Product Sales Statics */}
        <div className="lg:col-span-5 bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center mb-2">
              <h3 className="text-lg font-bold text-gray-900">Product Sales Statics</h3>
              <div className="flex gap-4 text-xs font-semibold text-gray-500">
                <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-[#c0b5f5]"></span> {prod1.name}</span>
                <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-gray-900"></span> {prod2.name}</span>
              </div>
            </div>
            <p className="text-xs text-gray-500 font-medium mb-6">
              Great results with <span className="border border-gray-900 text-gray-900 px-1.5 py-0.5 rounded-full text-[10px] font-bold mx-1"><ArrowUpRight size={10} className="inline mr-0.5"/> 12%</span> vs last month
            </p>
          </div>

          <div className="flex items-center justify-between">
            <div className="space-y-6">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <div className="w-1 h-3 bg-[#c0b5f5] rounded-full"></div>
                  <span className="text-xs font-medium text-gray-500 line-clamp-1">{prod1.name}</span>
                </div>
                <p className="text-3xl font-bold text-gray-900 mb-1">${prod1.revenue.toLocaleString()}</p>
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{prod1.sales} sales</p>
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <div className="w-1 h-3 bg-gray-900 rounded-full"></div>
                  <span className="text-xs font-medium text-gray-500 line-clamp-1">{prod2.name}</span>
                </div>
                <p className="text-3xl font-bold text-gray-900 mb-1">${prod2.revenue.toLocaleString()}</p>
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{prod2.sales} sales</p>
              </div>
            </div>
            {/* Donut Chart Mock */}
            <div className="relative w-48 h-48 flex items-center justify-center">
              {/* Outer Ring (Product 02 / Gray-900) */}
              <div className="absolute inset-0 rounded-full border-[12px] border-gray-100"></div>
              <div className="absolute inset-0 rounded-full border-[12px] border-gray-900 border-r-transparent border-t-transparent -rotate-45"></div>
              {/* Inner Ring (Product 01 / Purple) */}
              <div className="absolute inset-6 rounded-full border-[12px] border-gray-100"></div>
              <div className="absolute inset-6 rounded-full border-[12px] border-[#c0b5f5] border-l-transparent border-b-transparent rotate-[20deg]" style={{ borderTopColor: p1pct > 0 ? '#c0b5f5' : 'transparent', borderRightColor: p1pct > 50 ? '#c0b5f5' : 'transparent', borderBottomColor: p1pct > 75 ? '#c0b5f5' : 'transparent' }}></div>
            </div>
          </div>
        </div>

        {/* Sales Summary */}
        <div className="lg:col-span-7 bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-bold text-gray-900">Sales Summary</h3>
            <div className="flex gap-4 text-xs font-semibold text-gray-500">
              <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-[#c0b5f5]"></span> {prod1.name}</span>
              <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-gray-900"></span> {prod2.name}</span>
            </div>
          </div>
          
          <div className="flex-1 flex gap-4 relative">
             <div className="flex flex-col justify-between text-[11px] font-medium text-gray-400 py-1 w-10 text-right">
                 <span>$1500</span>
                 <span>$1000</span>
                 <span>$750</span>
                 <span>$500</span>
                 <span>$50</span>
                 <span>$25</span>
                 <span>$0</span>
             </div>
             
             {/* Chart Canvas Area */}
             <div className="flex-1 relative flex flex-col justify-end">
               {/* Background Grid Lines */}
               <div className="absolute inset-0 flex flex-col justify-between pointer-events-none">
                 {[1,2,3,4,5,6,7].map(i => <div key={i} className="w-full h-px border-b border-gray-50 border-dashed"></div>)}
               </div>

               {/* Mock Line Chart */}
               <div className="absolute inset-0 px-2 pt-8 pb-4">
                 {/* Product 01 Line (Purple) */}
                 <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 100 100">
                   {/* Gradient Fill */}
                   <defs>
                     <linearGradient id="grad1" x1="0" x2="0" y1="0" y2="1">
                       <stop offset="0%" stopColor="#c0b5f5" stopOpacity="0.4" />
                       <stop offset="100%" stopColor="#c0b5f5" stopOpacity="0" />
                     </linearGradient>
                     <linearGradient id="grad2" x1="0" x2="0" y1="0" y2="1">
                       <stop offset="0%" stopColor="#111827" stopOpacity="0.2" />
                       <stop offset="100%" stopColor="#111827" stopOpacity="0" />
                     </linearGradient>
                   </defs>
                   <path d="M0,60 C10,60 15,40 30,40 C40,40 45,35 60,35 C70,35 75,10 85,10 C90,10 95,30 100,5" fill="url(#grad1)" />
                   <path d="M0,60 C10,60 15,40 30,40 C40,40 45,35 60,35 C70,35 75,10 85,10 C90,10 95,30 100,5" fill="none" stroke="#c0b5f5" strokeWidth="1.5" />
                 </svg>
               </div>
               <div className="absolute inset-0 px-2 pt-16 pb-4">
                 {/* Product 02 Line (Gray-900) */}
                 <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 100 100">
                   <path d="M0,70 C10,70 15,50 30,50 C40,50 45,60 55,50 C65,40 75,20 85,20 C90,20 95,40 100,25" fill="url(#grad2)" />
                   <path d="M0,70 C10,70 15,50 30,50 C40,50 45,60 55,50 C65,40 75,20 85,20 C90,20 95,40 100,25" fill="none" stroke="#111827" strokeWidth="2" />
                 </svg>
               </div>

               {/* Tooltips */}
               <div className="absolute top-[20%] right-[25%] bg-white border border-gray-100 shadow-sm rounded-md px-2 py-1 text-[10px] font-bold text-gray-900 flex items-center gap-1 z-10">
                 $1200 <span className="text-[#c0b5f5]">+12%</span>
               </div>
               <div className="absolute top-[45%] left-[38%] bg-white border border-gray-100 shadow-sm rounded-md px-2 py-1 text-[10px] font-bold text-gray-900 flex items-center gap-1 z-10">
                 $500 <span className="text-gray-900">-10%</span>
               </div>
               <div className="absolute top-[45%] left-[40%] w-2 h-2 bg-gray-900 rounded-full border-2 border-white shadow-sm z-10"></div>
               <div className="absolute top-[20%] right-[28%] w-2 h-2 bg-[#c0b5f5] rounded-full border-2 border-white shadow-sm z-10"></div>

               {/* X-Axis Labels */}
               <div className="w-full flex justify-between text-[10px] font-medium text-gray-500 mt-2 px-2 absolute -bottom-6 left-0">
                 {['Feb','Mar','Apr','Mei','Jun','Jul','Aug','Sep','Otc','Nov'].map(m => (
                   <span key={m}>{m}</span>
                 ))}
               </div>
             </div>
          </div>
        </div>
      </div>

      {/* Main Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* All time spending */}
        <div className="lg:col-span-8 bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-between">
           <div className="flex justify-between items-center mb-6">
             <h3 className="text-lg font-bold text-gray-900">All time spending</h3>
             <button className="px-4 py-2 bg-[#f4f4f5] rounded-xl text-xs font-semibold text-gray-700 hover:bg-gray-200 transition-colors">
               Show all
             </button>
           </div>
           
           <div className="flex items-start justify-between relative">
             <div className="space-y-6 z-10">
                <div className="flex gap-4 text-xs font-semibold text-gray-500">
                 <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-gray-900"></span> ${stats ? (stats.revenue * 1.05).toLocaleString() : '0'} Total Spend</span>
                 <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-[#c0b5f5]"></span> ${stats ? stats.revenue.toLocaleString() : '0'} Sales</span>
               </div>
               
               <div className="flex gap-12">
                 <div>
                   <p className="text-3xl font-bold text-gray-900 mb-1">{stats?.customers || 0}</p>
                   <p className="text-xs font-medium text-gray-500">User</p>
                 </div>
                 <div>
                   <p className="text-3xl font-bold text-gray-900 mb-1">{stats?.orders || 0}</p>
                   <p className="text-xs font-medium text-gray-500">Orders</p>
                 </div>
               </div>
               
               <div>
                 <p className="text-3xl font-bold text-gray-900 mb-1">7.4%</p>
                 <p className="text-xs font-medium text-gray-500">Conversion rate</p>
               </div>
             </div>
             
             {/* S-Curve Line Chart */}
             <div className="absolute right-0 bottom-0 w-[60%] h-48 opacity-80 pointer-events-none">
               <svg className="w-full h-full overflow-visible" preserveAspectRatio="none" viewBox="0 0 100 100">
                  <path d="M0,90 C40,90 60,10 100,10" fill="none" stroke="#c0b5f5" strokeWidth="2" strokeDasharray="4 4" />
                  <path d="M0,90 C40,90 60,30 100,20" fill="none" stroke="#111827" strokeWidth="2" />
                  <circle cx="65" cy="55" r="3" fill="#111827" stroke="white" strokeWidth="1.5" />
               </svg>
             </div>
           </div>
        </div>

        {/* 4 Month Sales (Typo in image "4 Moth Sales") */}
        <div className="lg:col-span-4 bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <div className="flex justify-between items-start mb-2">
            <div>
              <h3 className="text-lg font-bold text-gray-900">4 Month Sales</h3>
              <p className="text-xs text-gray-500 font-medium">Showing top Sales</p>
            </div>
            <MoreHorizontal size={18} className="text-gray-400 cursor-pointer" />
          </div>

          <div className="space-y-6 mt-8">
            <div>
              <div className="flex justify-between items-center text-sm font-bold text-gray-900 mb-2">
                <span>Table</span>
                <span>50%</span>
              </div>
              <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                <div className="h-full bg-[#c0b5f5]" style={{ width: '50%' }}></div>
              </div>
            </div>
            
            <div>
              <div className="flex justify-between items-center text-sm font-bold text-gray-900 mb-2">
                <span>Home Office</span>
                <span>32%</span>
              </div>
              <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                <div className="h-full bg-blue-400" style={{ width: '32%' }}></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center text-sm font-bold text-gray-900 mb-2">
                <span>Accessories</span>
                <span>70%</span>
              </div>
              <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                <div className="h-full bg-gray-900" style={{ width: '70%' }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}
