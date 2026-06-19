'use client';

import {
  TrendingUp, TrendingDown, ArrowUpRight, Grid, ListFilter, MoreHorizontal, Search, Calendar, ChevronDown
} from 'lucide-react';
import Image from 'next/image';

import DashboardHeader from '@/components/dashboard/DashboardHeader';

import { useState, useEffect } from 'react';
import { api } from '@/lib/api';

export default function SellerDashboard() {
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


  const chartData = stats?.chartData || [];

  const recentTransactions = stats?.recentTransactions || [];

  return (
    <div className="max-w-[1400px] mx-auto pb-10">
      <DashboardHeader title="Overview" storeName={stats?.storeName} />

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

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

        {/* LEFT COLUMN - 8 cols */}
        <div className="lg:col-span-8 space-y-6">
          {/* Allocation Funds Chart */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-bold text-gray-900">Allocation Funds</h3>
              <div className="flex items-center gap-6">
                <div className="flex items-center gap-3 text-xs font-medium text-gray-500">
                  <span className="flex items-center gap-1.5"><div className="w-2.5 h-2.5 rounded-full bg-gray-200"></div> Income</span>
                  <span className="flex items-center gap-1.5"><div className="w-2.5 h-2.5 rounded-full bg-gray-900"></div> Expense</span>
                </div>
                <button className="flex items-center gap-2 px-3 py-1.5 bg-[#f4f4f5] rounded-lg text-xs font-semibold text-gray-700">
                  Monthly <ChevronDown size={14} className="text-gray-900" />
                </button>
              </div>
            </div>
            <div className="flex items-center gap-3 mb-8">
              <p className="text-[2.5rem] leading-none font-bold text-gray-900">{stats ? `$${stats.revenue.toLocaleString()}` : '$0'}</p>
              <span className="flex items-center px-2 py-1 bg-gray-900 text-white rounded-md text-xs font-bold"><ArrowUpRight size={14} className="mr-0.5" /> +12%</span>
            </div>

            {/* Y-Axis and Bars */}
            <div className="flex h-56 gap-4">
              {/* Y-Axis */}
              <div className="flex flex-col justify-between text-[11px] font-medium text-gray-400 py-4 w-10 text-right">
                <span>$1500</span>
                <span>$1000</span>
                <span>$750</span>
                <span>$500</span>
                <span>$50</span>
                <span>$25</span>
                <span>$0</span>
              </div>
              {/* Bars */}
              <div className="flex-1 flex items-end justify-between gap-1 border-b border-gray-100 pb-2">
                {chartData.map((data: { income: number, month: string, expense: number }, i: number) => (
                  <div key={i} className="flex-1 flex flex-col items-center gap-3 group cursor-pointer">
                    <div className="w-full flex justify-center gap-1.5 items-end h-44 relative">
                      <div className="w-full max-w-[14px] bg-[#f4f4f5] rounded-t-lg transition-all group-hover:bg-gray-200" style={{ height: `${data.income}%` }}></div>
                      <div className="w-full max-w-[14px] bg-gray-900 rounded-t-lg transition-all shadow-sm" style={{ height: `${data.expense}%` }}></div>
                    </div>
                    <span className="text-xs font-medium text-gray-500">{data.month}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Top Transaction */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-bold text-gray-900">Top Transaction</h3>
              <button className="flex items-center gap-2 px-3 py-1.5 bg-[#f4f4f5] rounded-lg text-xs font-semibold text-gray-700">
                Monthly <ChevronDown size={14} className="text-gray-900" />
              </button>
            </div>

            <div className="flex justify-between items-center mb-6">
              <p className="text-sm font-semibold text-gray-900">{stats?.orders || 0} Transaction{stats?.orders !== 1 && 's'}</p>
              <div className="flex items-center gap-3">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={14} />
                  <input type="text" placeholder="Search Transaction" className="pl-8 pr-4 py-2 bg-[#f4f4f5] rounded-lg text-xs focus:outline-none w-48" />
                </div>
                <div className="flex items-center bg-[#f4f4f5] rounded-lg p-1">
                  <button className="p-1.5 bg-white rounded shadow-sm text-gray-900"><Grid size={14} /></button>
                  <button className="p-1.5 text-gray-400"><ListFilter size={14} /></button>
                </div>
                <button className="p-2 bg-[#f4f4f5] rounded-lg text-gray-600"><MoreHorizontal size={14} /></button>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs font-medium text-gray-900">
                <thead>
                  <tr className="border-b border-gray-100">
                    <th className="pb-3 font-semibold">Customer ID</th>
                    <th className="pb-3 font-semibold">Category</th>
                    <th className="pb-3 font-semibold">Date</th>
                    <th className="pb-3 font-semibold">Price</th>
                    <th className="pb-3 font-semibold">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {recentTransactions.map((tx: any, idx: number) => (
                    <tr key={idx} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                      <td className="py-3 text-xs font-medium text-gray-600">#{tx.id.toString().slice(-6)}</td>
                      <td className="py-3 text-xs font-medium text-gray-900">Product</td>
                      <td className="py-3 text-xs text-gray-500">Today</td>
                      <td className="py-3 text-xs font-bold text-gray-900">{tx.amount}</td>
                      <td className="py-3">
                        <span className={`px-2 py-1 rounded-full text-[10px] font-bold ${tx.status === 'Delivered' || tx.status === 'Paid' ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'}`}>{tx.status}</span>
                      </td>
                    </tr>
                  ))}
                  {recentTransactions.length === 0 && !isLoading && (
                    <tr>
                      <td className="py-4 text-gray-500 text-center" colSpan={5}>No recent transactions</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN - 4 cols */}
        <div className="lg:col-span-4 space-y-6">
          {/* Last Transaction */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-bold text-gray-900">Last Transaction</h3>
              <button className="px-3 py-1.5 bg-[#f4f4f5] rounded-lg text-xs font-semibold text-gray-700">
                Today
              </button>
            </div>

            <div className="space-y-5">
              {recentTransactions.map((tx: any) => (
                <div key={tx.id} className="flex items-center justify-between group cursor-pointer">
                  <div className="flex items-center gap-3">
                    <img src={tx.avatar} alt={tx.name} className="w-10 h-10 rounded-full border border-gray-100 object-cover" />
                    <div>
                      <p className="text-sm font-bold text-gray-900 group-hover:underline">{tx.name}</p>
                      <p className="text-xs text-gray-400 font-medium">{tx.status} Order</p>
                    </div>
                  </div>
                  <p className="text-sm font-bold text-gray-900">{tx.amount}</p>
                </div>
              ))}
              {recentTransactions.length === 0 && !isLoading && (
                <p className="text-sm text-gray-500 text-center py-4">No transactions found.</p>
              )}
            </div>
          </div>

          {/* Customer Growth Placeholder */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 h-[280px]">
            <h3 className="text-lg font-bold text-gray-900 mb-6">Customer Growth</h3>
            <div className="flex items-center gap-4 text-xs font-bold text-gray-900 mb-4">
              <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-gray-200"></span> UK 30%</span>
              <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-gray-900"></span> JP 30%</span>
            </div>
            {/* Mock map visual */}
            <div className="w-full h-36 bg-[#f4f4f5] rounded-xl relative overflow-hidden flex items-center justify-center border border-gray-100/50">
              {/* Abstract map shapes */}
              <div className="absolute top-4 left-4 w-16 h-12 bg-white/60 rounded-full blur-sm"></div>
              <div className="absolute top-10 left-20 w-24 h-16 bg-white/60 rounded-full blur-sm"></div>
              <div className="absolute top-6 right-12 w-20 h-14 bg-white/60 rounded-full blur-sm"></div>
              <div className="absolute bottom-4 right-24 w-16 h-10 bg-white/60 rounded-full blur-sm"></div>

              {/* Location Dots */}
              <div className="absolute top-[20%] left-[20%] group cursor-pointer">
                <div className="w-6 h-6 bg-gray-200/80 rounded-full flex items-center justify-center animate-pulse">
                  <div className="w-2 h-2 bg-gray-900 rounded-full"></div>
                </div>
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1 w-max px-2 py-1 bg-gray-900 text-white text-[10px] font-bold rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
                  US <span className="text-gray-400">15%</span>
                </div>
              </div>
              <div className="absolute top-[35%] left-[45%] group cursor-pointer">
                <div className="w-6 h-6 bg-gray-200/80 rounded-full flex items-center justify-center animate-pulse" style={{ animationDelay: '0.5s' }}>
                  <div className="w-2 h-2 bg-gray-900 rounded-full"></div>
                </div>
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1 w-max px-2 py-1 bg-gray-900 text-white text-[10px] font-bold rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
                  UK <span className="text-gray-400">30%</span>
                </div>
              </div>
              <div className="absolute top-[25%] left-[75%] group cursor-pointer">
                <div className="w-6 h-6 bg-gray-200/80 rounded-full flex items-center justify-center animate-pulse" style={{ animationDelay: '1s' }}>
                  <div className="w-2 h-2 bg-gray-900 rounded-full"></div>
                </div>
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1 w-max px-2 py-1 bg-gray-900 text-white text-[10px] font-bold rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
                  JP <span className="text-gray-400">30%</span>
                </div>
              </div>
              <div className="absolute top-[65%] left-[25%] group cursor-pointer">
                <div className="w-6 h-6 bg-gray-200/80 rounded-full flex items-center justify-center animate-pulse" style={{ animationDelay: '1.5s' }}>
                  <div className="w-2 h-2 bg-gray-900 rounded-full"></div>
                </div>
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1 w-max px-2 py-1 bg-gray-900 text-white text-[10px] font-bold rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
                  BR <span className="text-gray-400">5%</span>
                </div>
              </div>
              <div className="absolute top-[75%] left-[55%] group cursor-pointer">
                <div className="w-6 h-6 bg-gray-200/80 rounded-full flex items-center justify-center animate-pulse" style={{ animationDelay: '0.2s' }}>
                  <div className="w-2 h-2 bg-gray-900 rounded-full"></div>
                </div>
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1 w-max px-2 py-1 bg-gray-900 text-white text-[10px] font-bold rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
                  ZA <span className="text-gray-400">2%</span>
                </div>
              </div>
              <div className="absolute top-[60%] right-[15%] group cursor-pointer">
                <div className="w-6 h-6 bg-gray-200/80 rounded-full flex items-center justify-center animate-pulse" style={{ animationDelay: '0.8s' }}>
                  <div className="w-2 h-2 bg-gray-900 rounded-full"></div>
                </div>
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1 w-max px-2 py-1 bg-gray-900 text-white text-[10px] font-bold rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
                  PL <span className="text-gray-400">30%</span>
                </div>
              </div>
              <div className="absolute bottom-[15%] right-[30%] group cursor-pointer">
                <div className="w-6 h-6 bg-gray-200/80 rounded-full flex items-center justify-center animate-pulse" style={{ animationDelay: '1.2s' }}>
                  <div className="w-2 h-2 bg-gray-900 rounded-full"></div>
                </div>
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1 w-max px-2 py-1 bg-gray-900 text-white text-[10px] font-bold rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
                  AU <span className="text-gray-400">8%</span>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
