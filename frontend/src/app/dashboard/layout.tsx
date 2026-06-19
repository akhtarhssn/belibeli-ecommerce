'use client';

import { useAuth } from '@/context/AuthContext';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect } from 'react';
import Link from 'next/link';
import {
  LayoutDashboard,
  ShoppingBag,
  Store,
  Users,
  Settings,
  LogOut,
  Package,
  Star,
  PlusCircle,
  Hexagon,
  TrendingUp,
  CreditCard,
  RefreshCcw,
  FileText,
  Undo,
  Bell,
  Flag,
  Moon
} from 'lucide-react';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, logout, isLoading } = useAuth();
  const router = useRouter();
  const pathName = usePathname();

  const showWelcome = pathName === "/dashboard/admin" || pathName === "/dashboard/seller" || pathName === "/dashboard/buyer";

  useEffect(() => {
    if (!isLoading && !user) {
      router.push('/login');
    }
  }, [user, isLoading, router]);

  if (isLoading || !user) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-gray-900"></div>
      </div>
    );
  }

  const menuGroups = {
    admin: [
      {
        label: 'Main Menu',
        items: [
          { name: 'Overview', icon: LayoutDashboard, href: '/dashboard/admin' },
          { name: 'My Profile', icon: Users, href: '/dashboard/profile' },
          { name: 'Stores', icon: Store, href: '/dashboard/admin/stores' },
          { name: 'Products', icon: Package, href: '/dashboard/admin/products' },
          { name: 'Users', icon: Users, href: '/dashboard/admin/users' },
        ]
      }
    ],
    seller: [
      {
        label: 'Main Menu',
        items: [
          { name: 'Overview', icon: LayoutDashboard, href: '/dashboard/seller' },
          { name: 'Analytics', icon: TrendingUp, href: '#' },
          { name: 'Product', icon: Package, href: '/dashboard/seller/products' },
          { name: 'Sales', icon: ShoppingBag, href: '/dashboard/seller/sales' },
        ]
      },
      {
        label: 'Transaction',
        items: [
          { name: 'Payment', icon: CreditCard, href: '#' },
          { name: 'Refunds', icon: RefreshCcw, href: '#' },
          { name: 'Invoice', icon: FileText, href: '/dashboard/seller/invoice' },
          { name: 'Returns', icon: Undo, href: '#' },
        ]
      },
      {
        label: 'General',
        items: [
          { name: 'Notifications', icon: Bell, href: '#' },
          { name: 'Feedback', icon: Flag, href: '#' },
          { name: 'Setting', icon: Settings, href: '/dashboard/settings' },
        ]
      }
    ],
    buyer: [
      {
        label: 'Main Menu',
        items: [
          { name: 'Overview', icon: LayoutDashboard, href: '/dashboard/buyer' },
          { name: 'My Profile', icon: Users, href: '/dashboard/profile' },
          { name: 'My Orders', icon: ShoppingBag, href: '/dashboard/buyer/orders' },
          { name: 'Wishlist', icon: Star, href: '/dashboard/buyer/wishlist' },
        ]
      },
      {
        label: 'General',
        items: [
          { name: 'Setting', icon: Settings, href: '/dashboard/settings' },
        ]
      }
    ],
  };

  const currentGroups = menuGroups[user.role as keyof typeof menuGroups] || [];

  return (
    <div className="flex min-h-screen bg-gray-50/50">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-100 hidden md:flex flex-col sticky top-0 h-screen">
        <div className="p-6">
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <div className="w-8 h-8 bg-gray-900 text-white rounded-lg flex items-center justify-center font-black text-lg">B</div>
            <span className="text-xl font-bold tracking-tight text-gray-900 hidden sm:block">BeliBeli.com</span>
          </Link>
        </div>

        <nav className="flex-1 px-4 py-2 flex flex-col overflow-y-auto custom-scrollbar">
          {currentGroups.map((group) => (
            <div key={group.label} className="mb-6">
              <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-3 px-4">
                {group.label}
              </h3>
              <div className="flex flex-col gap-1">
                {group.items.map((item) => {
                  const isActive = pathName === item.href || (item.name === 'Product' && pathName.includes('/dashboard/seller/add-product')) || (item.name === 'Product' && pathName.includes('/dashboard/seller/products'));

                  return (
                    <Link
                      key={item.name}
                      href={item.href}
                      className={`flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all group ${isActive
                        ? 'bg-gray-900 text-white'
                        : 'text-gray-900 hover:bg-gray-900 hover:text-white duration-300'
                        }`}
                    >
                      <item.icon size={18} className={isActive ? 'text-white' : 'text-gray-900 group-hover:text-white duration-300'} />
                      {item.name}
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}

          {/* Bottom Actions */}
          <div className="mt-auto mb-4 px-4 space-y-2">
            <Link href="/dashboard/profile" className="w-full flex items-center justify-between gap-3 px-4 py-2.5 rounded-xl text-sm font-semibold text-gray-500 hover:bg-gray-50 hover:text-gray-900 transition-all group">
              <div className="flex items-center gap-3">
                <Users size={18} className="text-gray-400 group-hover:text-gray-600" />
                My Profile
              </div>
            </Link>

            <button onClick={() => { logout(); router.push('/login'); }} className="w-full flex items-center justify-between gap-3 px-4 py-2.5 rounded-xl text-sm font-semibold text-red-500 hover:bg-red-50 hover:text-red-600 transition-all group">
              <div className="flex items-center gap-3">
                <LogOut size={18} className="text-red-400 group-hover:text-red-500" />
                Logout
              </div>
            </button>

            <button className="w-full flex items-center justify-between gap-3 px-4 py-2.5 rounded-xl text-sm font-semibold text-gray-500 hover:bg-gray-50 hover:text-gray-900 transition-all group">
              <div className="flex items-center gap-3">
                <Moon size={18} className="text-gray-400 group-hover:text-gray-600" />
                Dark Mode
              </div>
              {/* Fake Toggle Switch */}
              <div className="w-8 h-4 bg-gray-200 rounded-full relative">
                <div className="w-3 h-3 bg-white rounded-full absolute top-0.5 left-0.5 shadow-sm" />
              </div>
            </button>
          </div>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-4 md:p-8">
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
          {children}
        </div>
      </main>
    </div>
  );
}
