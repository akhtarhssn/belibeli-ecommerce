'use client'

import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { categories } from '@/data/mockData';
import SearchSpotlight from './SearchSpotlight';
import { User, LogOut, LayoutDashboard, Settings, UserCircle } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useCart } from '@/context/CartContext';

const allCategories = ['All', ...categories.filter(c => c.name !== 'All').map(c => c.name)];

export default function Header() {
  const router = useRouter();
  const pathname = usePathname();
  const [isSpotlightOpen, setIsSpotlightOpen] = useState(false);
  const [showCategoryMenu, setShowCategoryMenu] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const { cartCount, toggleCart } = useCart();
  const { user, logout } = useAuth();
  const [showUserMenu, setShowUserMenu] = useState(false);
  const categoryRef = useRef<HTMLDivElement>(null);
  const userMenuRef = useRef<HTMLDivElement>(null);

  // Close dropdowns on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (categoryRef.current && !categoryRef.current.contains(e.target as Node)) {
        setShowCategoryMenu(false);
      }
      if (userMenuRef.current && !userMenuRef.current.contains(e.target as Node)) {
        setShowUserMenu(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const handleCategorySelect = (cat: string) => {
    setSelectedCategory(cat);
    setShowCategoryMenu(false);
    if (cat === 'All') {
      router.push('/');
    } else {
      router.push(`/?category=${encodeURIComponent(cat)}`);
    }
  };

  if (pathname?.startsWith('/dashboard')) return null;

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-30">
      <SearchSpotlight isOpen={isSpotlightOpen} onClose={() => setIsSpotlightOpen(false)} />
      {/* Top Banner */}
      <div className="border-b border-gray-100 hidden md:block">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 py-2 flex justify-between items-center text-xs text-gray-500">
          <div className="flex items-center gap-2 cursor-pointer hover:text-gray-800 transition">
            <span>📱</span> Download BeliBeli App
          </div>
          <div className="flex gap-4 divide-x divide-gray-200">
            <div className="pr-4 space-x-4">
              <Link href="#" className="hover:text-gray-800 transition">Mitra BeliBeli</Link>
              <Link href="#" className="hover:text-gray-800 transition">About BeliBeli</Link>
              <Link href="#" className="hover:text-gray-800 transition">BeliBeli Care</Link>
              <Link href="#" className="hover:text-gray-800 transition">Promo</Link>
            </div>
            {!user ? (
              <>
                <Link href="/login" className="font-semibold text-gray-800 hover:text-gray-600 transition">Sign Up</Link>
                <Link href="/login" className="font-semibold text-gray-800 hover:text-gray-600 transition pl-4">Login</Link>
              </>
            ) : (
              <div className="pl-4 text-gray-900 font-bold flex items-center gap-2">
                <span className="text-[10px] bg-gray-100 px-2 py-0.5 rounded-full uppercase tracking-widest text-gray-400">Member</span>
                Welcome back, {user.email.split('@')[0]}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="max-w-7xl mx-auto px-4 lg:px-8 py-4 flex items-center justify-between gap-6">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <div className="w-8 h-8 bg-gray-900 text-white rounded-lg flex items-center justify-center font-black text-lg">B</div>
          <span className="text-xl font-bold tracking-tight text-gray-900 hidden sm:block">BeliBeli.com</span>
        </Link>

        {/* Search Bar — click to open Spotlight */}
        <div className="flex-1 max-w-3xl hidden sm:block relative">
          <button
            type="button"
            onClick={() => setIsSpotlightOpen(true)}
            className="w-full flex items-center rounded-2xl border border-gray-200 bg-white shadow-sm hover:shadow-md hover:border-gray-300 transition-all text-left group"
          >
            {/* Category pill */}
            <div className="flex items-center gap-2 px-4 py-3 border-r border-gray-200 text-sm font-semibold text-gray-500 shrink-0">
              <span>All</span>
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M6 9l6 6 6-6" /></svg>
            </div>
            {/* Fake input */}
            <div className="flex-1 flex items-center px-4 py-3 text-sm text-gray-400">
              Search premium products...
            </div>
            <div className="flex items-center justify-center px-4 border-l border-gray-200 text-gray-400 group-hover:text-gray-600 transition">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
              </svg>
            </div>
          </button>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button className="w-10 h-10 rounded-xl flex items-center justify-center text-gray-500 hover:bg-gray-100 hover:text-gray-800 transition">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
              <path d="M13.73 21a2 2 0 0 1-3.46 0" />
            </svg>
          </button>
          <button
            onClick={toggleCart}
            className="w-10 h-10 rounded-xl flex items-center justify-center text-gray-500 hover:bg-gray-100 hover:text-gray-800 transition relative"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <path d="M16 10a4 4 0 01-8 0" />
            </svg>
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center px-1 border-2 border-white">
                {cartCount > 99 ? '99+' : cartCount}
              </span>
            )}
          </button>

          {/* User Profile / Auth Toggle */}
          <div className="relative" ref={userMenuRef}>
            {!user ? (
              <Link
                href="/login"
                className="w-10 h-10 rounded-xl bg-gray-900 text-white flex items-center justify-center hover:bg-gray-800 transition shadow-lg shadow-gray-200"
              >
                <User size={18} />
              </Link>
            ) : (
              <>
                <button
                  onClick={() => setShowUserMenu(!showUserMenu)}
                  className="w-10 h-10 rounded-xl bg-gray-50 border border-gray-100 text-gray-900 flex items-center justify-center hover:border-gray-900 transition font-black text-xs shadow-sm"
                >
                  {user.email[0].toUpperCase()}
                </button>

                {showUserMenu && (
                  <div className="absolute top-12 right-0 w-64 bg-white rounded-2xl shadow-2xl border border-gray-100 py-3 z-50 animate-in fade-in slide-in-from-top-2 duration-200 overflow-hidden">
                    <div className="px-5 py-3 border-b border-gray-50 mb-2">
                      <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-1">Authenticated</p>
                      <p className="text-sm font-black text-gray-900 truncate">{user.email}</p>
                      <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest mt-1">Role: {user.role}</p>
                    </div>
                    <Link
                      href={`/dashboard/${user.role}`}
                      onClick={() => setShowUserMenu(false)}
                      className="flex items-center gap-3 px-5 py-3 text-xs font-black text-gray-600 hover:text-gray-900 hover:bg-gray-50 transition"
                    >
                      <LayoutDashboard size={14} /> Dashboard
                    </Link>
                    <Link
                      href="/dashboard/profile"
                      onClick={() => setShowUserMenu(false)}
                      className="flex items-center gap-3 px-5 py-3 text-xs font-black text-gray-600 hover:text-gray-900 hover:bg-gray-50 transition"
                    >
                      <UserCircle size={14} /> My Profile
                    </Link>
                    <Link
                      href="/dashboard/settings"
                      onClick={() => setShowUserMenu(false)}
                      className="flex items-center gap-3 px-5 py-3 text-xs font-black text-gray-600 hover:text-gray-900 hover:bg-gray-50 transition"
                    >
                      <Settings size={14} /> Settings
                    </Link>
                    <div className="h-px bg-gray-50 my-2 mx-5" />
                    <button
                      onClick={() => { logout(); setShowUserMenu(false); }}
                      className="w-full flex items-center gap-3 px-5 py-3 text-xs font-black text-rose-500 hover:bg-rose-50 transition"
                    >
                      <LogOut size={14} /> Sign Out
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
