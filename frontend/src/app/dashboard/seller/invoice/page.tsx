'use client';

import {
  MoreHorizontal, TrendingUp, TrendingDown, ArrowUpRight, Grid, ListFilter,
  Plus, ChevronRight, ChevronLeft, ChevronsLeft, ChevronsRight, Trash2, ChevronDown,
  Search
} from 'lucide-react';
import DashboardHeader from '@/components/dashboard/DashboardHeader';

export default function InvoicePage() {
  const statCards = [
    { name: 'Total Reven', value: '$734,241', trend: '+3.1%', positive: true },
    { name: 'Total Customer', value: '734,241', trend: '+5.1%', positive: true },
    { name: 'Total Transaction', value: '734', trend: '-5.1%', positive: false },
    { name: 'Total Product', value: '841', trend: '+5.1%', positive: true },
  ];

  const invoices = [
    { id: 'INV-10022024-001', name: 'Kamisato Ayaka', email: 'Ayaka_@gmail.com', startDate: 'Feb 12, 2024', dueDate: 'Feb 19, 2024', amount: '$95.66', status: 'Paid' },
    { id: 'INV-10022024-002', name: 'Kamisato Ayato', email: 'Ayato_@gamil.com', startDate: 'Feb 10, 2024', dueDate: 'Feb 17, 2024', amount: '$47.44', status: 'Pending' },
    { id: 'INV-10022024-003', name: 'Raiden Shogun', email: 'Raiden_@gamil.com', startDate: 'Feb 8, 2024', dueDate: 'Feb 15, 2024', amount: '$48.44', status: 'Paid' },
    { id: 'INV-10022024-004', name: 'El Maulina', email: 'Maulina_@gmail.com', startDate: 'Feb 6, 2024', dueDate: 'Feb 13, 2024', amount: '$43.44', status: 'Unpaid' },
    { id: 'INV-10022024-005', name: 'Falah Maulana', email: 'Falah_@gmail.com', startDate: 'Feb 4, 2024', dueDate: 'Feb 11, 2024', amount: '$43.44', status: 'Paid' },
    { id: 'INV-10022024-006', name: 'Achmad Van', email: 'Achmad_@gmail.com', startDate: 'Feb 2, 2024', dueDate: 'Feb 10, 2024', amount: '$43.44', status: 'Pending' },
    { id: 'INV-10022024-007', name: 'Xiaoli', email: 'Xiaoli_@gmail.com', startDate: 'Jan 31, 2024', dueDate: 'Feb 08, 2024', amount: '$43.44', status: 'Unpaid' },
    { id: 'INV-10022024-008', name: 'Xialing', email: 'Xialing_@gmail.com', startDate: 'Jan 29, 2024', dueDate: 'Feb 06, 2024', amount: '$43.44', status: 'Paid' },
    { id: 'INV-10022024-009', name: 'Eula', email: 'Eula@gmail.com', startDate: 'Jan 28, 2024', dueDate: 'Feb 04, 2024', amount: '$43.44', status: 'Unpaid' },
  ];

  return (
    <div className="max-w-[1400px] mx-auto pb-10">
      <DashboardHeader title="Invoice" />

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

      {/* Invoice Section */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-xl font-bold text-gray-900">Invoice</h2>
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 px-4 py-2.5 bg-[#f4f4f5] rounded-xl text-sm font-semibold text-gray-700 hover:bg-gray-200 transition-colors">
              Monthly <ChevronDown size={16} className="text-gray-900" />
            </button>
            <button className="flex items-center gap-2 px-4 py-2.5 bg-gray-900 text-white rounded-xl text-sm font-semibold hover:bg-gray-800 transition-colors">
              Add Invoice <Plus size={16} />
            </button>
          </div>
        </div>

        {/* Tabs and Controls */}
        <div className="flex flex-col xl:flex-row justify-between items-start xl:items-center gap-4 mb-6 border-b border-gray-100 pb-4">
          <div className="flex items-center gap-6 text-sm font-bold">
            <div className="flex items-center gap-2 text-gray-900 border-b-2 border-gray-900 pb-4 -mb-[17px] cursor-pointer">
              All Invoice <span className="bg-gray-900 text-white px-2 py-0.5 rounded-md text-[10px]">7000</span>
            </div>
            <div className="flex items-center gap-2 text-gray-400 hover:text-gray-900 pb-4 -mb-[17px] cursor-pointer transition-colors">
              Paid <span className="bg-[#f4f4f5] text-gray-600 px-2 py-0.5 rounded-md text-[10px]">5000</span>
            </div>
            <div className="flex items-center gap-2 text-gray-400 hover:text-gray-900 pb-4 -mb-[17px] cursor-pointer transition-colors">
              Pending <span className="bg-[#e0f2fe] text-sky-600 px-2 py-0.5 rounded-md text-[10px]">1400</span>
            </div>
            <div className="flex items-center gap-2 text-gray-400 hover:text-gray-900 pb-4 -mb-[17px] cursor-pointer transition-colors">
              Unpaid <span className="bg-[#ffe4e6] text-rose-600 px-2 py-0.5 rounded-md text-[10px]">600</span>
            </div>
          </div>

          <div className="flex items-center gap-4 text-xs">
            <div className="flex items-center gap-2 text-gray-500 font-medium">
              Show
              <button className="flex items-center gap-1 px-2 py-1 bg-[#f4f4f5] rounded border border-gray-200">
                10 <ChevronDown size={12} />
              </button>
              Entries
            </div>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={14} />
              <input
                type="text"
                placeholder="Search By Email"
                className="pl-8 pr-4 py-2 bg-[#f4f4f5] rounded-lg text-xs focus:outline-none w-48"
              />
            </div>
            <div className="flex items-center bg-[#f4f4f5] rounded-lg p-1">
              <button className="p-1.5 bg-white rounded shadow-sm text-gray-900"><Grid size={14} /></button>
              <button className="p-1.5 text-gray-400"><ListFilter size={14} /></button>
            </div>
            <button className="p-2 bg-[#f4f4f5] rounded-lg text-gray-600"><MoreHorizontal size={14} /></button>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto w-full">
          <table className="w-full text-left text-xs text-gray-900">
            <thead>
              <tr>
                <th className="pb-4 font-bold">Invoince ID</th>
                <th className="pb-4 font-bold">Name Client</th>
                <th className="pb-4 font-bold">Email</th>
                <th className="pb-4 font-bold">Start Date</th>
                <th className="pb-4 font-bold">Due Date</th>
                <th className="pb-4 font-bold">Invoince Amout</th>
                <th className="pb-4 font-bold">Status</th>
                <th className="pb-4 font-bold">Action</th>
              </tr>
            </thead>
            <tbody>
              {invoices.map((inv, idx) => (
                <tr key={inv.id} className={`${idx % 2 === 0 ? 'bg-gray-50/50' : 'bg-white'} border-b border-gray-50`}>
                  <td className="py-4 px-2 font-semibold text-gray-600 rounded-l-lg">{inv.id}</td>
                  <td className="py-4 font-bold">{inv.name}</td>
                  <td className="py-4 text-gray-500 font-medium">{inv.email}</td>
                  <td className="py-4 font-medium">{inv.startDate}</td>
                  <td className="py-4 font-medium">{inv.dueDate}</td>
                  <td className="py-4 font-bold">{inv.amount}</td>
                  <td className="py-4">
                    <span className={`px-3 py-1 rounded-md text-[10px] font-bold ${inv.status === 'Paid' ? 'bg-gray-900 text-white' :
                        inv.status === 'Pending' ? 'bg-[#e0f2fe] text-sky-600' :
                          'bg-[#ffe4e6] text-rose-600'
                      }`}>
                      {inv.status}
                    </span>
                  </td>
                  <td className="py-4 rounded-r-lg">
                    <div className="flex items-center gap-2">
                      <button className="w-6 h-6 flex items-center justify-center border border-gray-200 bg-white rounded text-gray-400 hover:text-gray-900 hover:border-gray-300 transition-colors">
                        <ChevronRight size={14} />
                      </button>
                      <button className="w-6 h-6 flex items-center justify-center border border-gray-200 bg-white rounded text-gray-400 hover:text-gray-900 hover:border-gray-300 transition-colors">
                        <MoreHorizontal size={14} />
                      </button>
                      <button className="w-6 h-6 flex items-center justify-center bg-[#ffe4e6] rounded text-rose-500 hover:bg-rose-200 transition-colors">
                        <Trash2 size={12} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between mt-6 text-xs text-gray-500 font-medium">
          <p>showing 1 to 10 of 7000 entries</p>
          <div className="flex items-center gap-1">
            <button className="w-7 h-7 flex items-center justify-center rounded-md bg-[#f4f4f5] hover:bg-gray-200 transition-colors">
              <ChevronsLeft size={14} />
            </button>
            <button className="w-7 h-7 flex items-center justify-center rounded-md bg-[#f4f4f5] hover:bg-gray-200 transition-colors">
              <ChevronLeft size={14} />
            </button>
            <button className="w-7 h-7 flex items-center justify-center rounded-md bg-gray-900 text-white font-bold">1</button>
            <button className="w-7 h-7 flex items-center justify-center rounded-md bg-[#f4f4f5] hover:bg-gray-200 font-bold transition-colors">2</button>
            <button className="w-7 h-7 flex items-center justify-center rounded-md bg-[#f4f4f5] hover:bg-gray-200 font-bold transition-colors">3</button>
            <button className="w-7 h-7 flex items-center justify-center rounded-md text-gray-400 font-bold">...</button>
            <button className="w-7 h-7 flex items-center justify-center rounded-md bg-[#f4f4f5] hover:bg-gray-200 font-bold transition-colors">10</button>
            <button className="w-7 h-7 flex items-center justify-center rounded-md bg-[#f4f4f5] hover:bg-gray-200 transition-colors">
              <ChevronRight size={14} />
            </button>
            <button className="w-7 h-7 flex items-center justify-center rounded-md bg-[#f4f4f5] hover:bg-gray-200 transition-colors">
              <ChevronsRight size={14} />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
