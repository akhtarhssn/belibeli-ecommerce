'use client';

import { useAuth } from '@/context/AuthContext';
import { User, Mail, Shield, BadgeCheck, Pencil } from 'lucide-react';

export default function ProfilePage() {
  const { user } = useAuth();

  if (!user) return null;

  return (
    <div className="max-w-4xl">
      <div className="mb-8">
        <h1 className="text-3xl font-black text-gray-900 tracking-tight">My Profile</h1>
        <p className="text-gray-500 font-medium">Manage your personal information and account status.</p>
      </div>

      <div className="grid gap-8">
        {/* Profile Card */}
        <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden">
          <div className="h-32 bg-gray-900 border-b border-gray-100" />
          <div className="px-8 pb-8">
            <div className="relative -mt-16 mb-6">
              <div className="w-32 h-32 bg-white rounded-3xl p-2 shadow-xl">
                <div className="w-full h-full bg-gray-100 rounded-2xl flex items-center justify-center font-black text-4xl text-gray-900 border-4 border-white">
                  {user.email[0].toUpperCase()}
                </div>
              </div>
              <button className="absolute bottom-2 right-2 p-2 bg-gray-900 text-white rounded-xl shadow-lg hover:scale-105 transition active:scale-95">
                <Pencil size={16} />
              </button>
            </div>

            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div>
                <div className="flex items-center gap-2 mb-1">
                    <h2 className="text-2xl font-black text-gray-900 tracking-tight">{user.email.split('@')[0]}</h2>
                    <BadgeCheck size={20} className="text-blue-500 fill-blue-500 text-white" />
                </div>
                <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">{user.role}</p>
              </div>
              <div className="flex gap-3">
                <button className="px-6 py-3 bg-gray-900 text-white rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-gray-800 transition shadow-xl shadow-gray-200">
                  Update Profile
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Details Grid */}
        <div className="grid md:grid-cols-2 gap-6">
           <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm">
                <div className="flex items-center gap-4 mb-6">
                    <div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center text-gray-400">
                        <Mail size={20} />
                    </div>
                    <div>
                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Email Address</p>
                        <p className="font-black text-gray-900">{user.email}</p>
                    </div>
                </div>
                <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center text-gray-400">
                        <Shield size={20} />
                    </div>
                    <div>
                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">User ID</p>
                        <p className="font-black text-gray-900 text-xs truncate max-w-[150px]">{user.id}</p>
                    </div>
                </div>
           </div>

           <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm">
                <div className="flex items-center gap-4 mb-6">
                    <div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center text-gray-400">
                        <BadgeCheck size={20} />
                    </div>
                    <div>
                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Account Status</p>
                        <span className="inline-block px-3 py-1 bg-green-50 text-green-600 text-[10px] font-black rounded-lg border border-green-100 uppercase tracking-widest">Active</span>
                    </div>
                </div>
                <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center text-gray-400">
                        <User size={20} />
                    </div>
                    <div>
                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Role Privilege</p>
                        <p className="font-black text-gray-900 uppercase text-xs">{user.role}</p>
                    </div>
                </div>
           </div>
        </div>
      </div>
    </div>
  );
}
