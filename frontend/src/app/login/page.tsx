'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { api } from '@/lib/api';
import { useAuth } from '@/context/AuthContext';

export default function LoginPage() {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const { login } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      const result = await api.post('/auth/login', {
        email: formData.email, // backend handles both email and ID in the id field now
        password: formData.password,
      });

      // Fetch user profile after login to get full details (role, etc.)
      const profileResult = await api.get('/users/me', {
        headers: { Authorization: `Bearer ${result.data.accessToken}` }
      });

      login(result.data.accessToken, profileResult.data);
    } catch (err: any) {
      setError(err.message || 'Login failed. Please check your credentials.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-[calc(100vh-200px)] py-12 px-4 bg-gray-50/50">
      <div className="bg-white p-8 md:p-12 rounded-3xl border border-gray-200 w-full max-w-md shadow-2xl shadow-gray-200/50">

        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-12 h-12 bg-gray-900 text-white rounded-xl font-bold text-2xl mb-4">
            B
          </div>
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight mb-2">Welcome Back</h1>
          <p className="text-gray-500 font-medium text-sm">
            Login to your BeliBeli account to continue shopping or selling
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          {error && (
            <div className="p-4 bg-red-50 text-red-600 text-sm font-bold rounded-xl border border-red-100">
              {error}
            </div>
          )}

          <div>
            <label className="block mb-2 text-sm font-bold text-gray-900">Email Address</label>
            <input
              required
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              placeholder="name@example.com"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-black outline-none focus:ring-2 focus:ring-gray-900 focus:bg-white focus:border-transparent transition-all text-sm"
            />
          </div>

          <div>
            <label className="block mb-2 text-sm font-bold text-gray-900">Password</label>
            <input
              required
              type="password"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              placeholder="••••••••"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-black outline-none focus:ring-2 focus:ring-gray-900 focus:bg-white focus:border-transparent transition-all text-sm"
            />
          </div>

          <div className="flex justify-end">
            <Link href="#" className="text-sm font-bold text-gray-500 hover:text-gray-900 transition-colors">Forgot password?</Link>
          </div>

          <button
            disabled={isLoading}
            className="w-full py-4 mt-2 bg-gray-900 hover:bg-gray-800 text-white rounded-xl font-bold text-sm shadow-lg transition-transform active:scale-95 disabled:opacity-50"
          >
            {isLoading ? 'Logging in...' : 'Login'}
          </button>
        </form>

        <div className="text-center mt-6 text-sm font-medium">
          <span className="text-gray-500">Don't have an account? </span>
          <Link href="/signup" className="font-bold text-gray-900 hover:text-primary transition-colors">Sign Up</Link>
        </div>
      </div>
    </div>
  );
}
