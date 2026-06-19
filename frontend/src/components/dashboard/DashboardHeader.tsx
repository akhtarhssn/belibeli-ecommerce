'use client';

import { Search, Calendar, ChevronDown, Users, LogOut } from 'lucide-react';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';

export default function DashboardHeader({ title, storeName = 'Kamisato Aya' }: { title: string, storeName?: string }) {
  const { logout } = useAuth();
  const router = useRouter();

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  return (
    <div className="flex items-center justify-between mb-8 relative z-50">
      <h1 className="text-2xl font-bold text-gray-900">{title}</h1>
      <div className="flex items-center gap-3">
        <div className="relative hidden md:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
          <input
            type="text"
            placeholder="Search"
            className="pl-9 pr-12 py-2.5 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-gray-300 transition-colors w-64"
          />
          <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1 text-xs text-gray-400 font-medium px-1.5 py-1 bg-gray-50 rounded-md border border-gray-100">
            <span>⌘</span> K
          </div>
        </div>
        <button className="flex items-center gap-2 px-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors">
          <Calendar size={16} className="text-gray-400" /> Feb <ChevronDown size={14} className="text-gray-400 ml-1" />
        </button>
        <button className="flex items-center gap-2 px-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors">
          Sales <ChevronDown size={14} className="text-gray-400 ml-4" />
        </button>
        
        <div className="flex items-center gap-3 pl-4 ml-1 border-l border-gray-200 relative group cursor-pointer py-1">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-bold text-gray-900">{storeName}</p>
            <p className="text-xs text-gray-500 font-medium">Manager</p>
          </div>
          <div className="w-10 h-10 rounded-full bg-gray-200 overflow-hidden relative border border-gray-200">
            <img src="https://i.pravatar.cc/150?u=kamisato" alt="Profile" className="w-full h-full object-cover" />
            <div className="absolute bottom-0 right-0 w-3 h-3 bg-gray-900 border-2 border-white rounded-full"></div>
          </div>

          <div className="absolute right-0 top-full mt-1 w-48 bg-white border border-gray-100 rounded-xl shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all overflow-hidden z-[100]">
            <Link href="/dashboard/profile" className="flex items-center gap-2 px-4 py-3 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors">
              <Users size={16} className="text-gray-400" />
              My Profile
            </Link>
            <div className="w-full h-px bg-gray-100"></div>
            <button onClick={handleLogout} className="w-full flex items-center gap-2 px-4 py-3 text-sm font-medium text-red-600 hover:bg-red-50 transition-colors text-left">
              <LogOut size={16} className="text-red-500" />
              Logout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
