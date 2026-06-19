'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Footer() {
  const pathname = usePathname();
  if (pathname?.startsWith('/dashboard')) return null;

  return (
    <footer className="w-full">
      {/* Visual Break / Tagline Section */}
      <div className="relative h-[300px] flex items-center justify-center bg-gray-300 overflow-hidden">
        {/* Placeholder image for clothes rack */}
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-800/80 to-transparent z-10 pointer-events-none"></div>
        <img 
            src="https://placehold.co/1200x400/555555/aaaaaa?text=Clothes+Rack" 
            alt="Clothes background" 
            className="absolute inset-0 w-full h-full object-cover"
        />
        
        <h2 className="relative z-20 text-white text-4xl md:text-5xl font-light italic tracking-wide text-center px-4">
          “Let’s Shop Beyond Boundaries”
        </h2>
      </div>

      {/* Main Footer Content */}
      <div className="bg-[#22252a] text-white pt-16 pb-8 px-4 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-6 gap-8 mb-12">
            
            {/* Brand Info */}
            <div className="col-span-2 flex flex-col gap-4">
              <Link href="/" className="flex items-center gap-2 mb-2">
                <div className="w-8 h-8 bg-white text-gray-900 rounded-md flex items-center justify-center font-bold text-xl">
                   B
                </div>
                <span className="text-xl font-bold tracking-tight">BeliBeli.com</span>
              </Link>
              <p className="text-gray-400 text-sm">"Let's Shop Beyond Boundaries"</p>
              
              <div className="flex gap-4 mt-4">
                {/* Social Icons Placeholders */}
                <span className="w-8 h-8 bg-gray-700 hover:bg-gray-600 rounded-full flex items-center justify-center cursor-pointer transition">IG</span>
                <span className="w-8 h-8 bg-gray-700 hover:bg-gray-600 rounded-full flex items-center justify-center cursor-pointer transition">TW</span>
                <span className="w-8 h-8 bg-gray-700 hover:bg-gray-600 rounded-full flex items-center justify-center cursor-pointer transition">YT</span>
              </div>
            </div>

            {/* Links Columns */}
            <div className="flex flex-col gap-4">
              <h4 className="font-semibold text-gray-200">BeliBeli</h4>
              <ul className="flex flex-col gap-3 text-sm text-gray-400">
                <li><Link href="#" className="hover:text-white transition">About BeliBeli</Link></li>
                <li><Link href="#" className="hover:text-white transition">Career</Link></li>
                <li><Link href="#" className="hover:text-white transition">Mini Blog</Link></li>
                <li><Link href="#" className="hover:text-white transition">B2B Digital</Link></li>
              </ul>
            </div>

            <div className="flex flex-col gap-4">
              <h4 className="font-semibold text-gray-200">Buy</h4>
              <ul className="flex flex-col gap-3 text-sm text-gray-400">
                <li><Link href="#" className="hover:text-white transition">BeliBeli Care</Link></li>
                <li><Link href="#" className="hover:text-white transition">BeliBeli C2C</Link></li>
                <li><Link href="#" className="hover:text-white transition">Mini Mall</Link></li>
                <li><Link href="#" className="hover:text-white transition">Promo</Link></li>
              </ul>
            </div>

            <div className="flex flex-col gap-4">
              <h4 className="font-semibold text-gray-200">Sell</h4>
              <ul className="flex flex-col gap-3 text-sm text-gray-400">
                <li><Link href="#" className="hover:text-white transition">Seller Education Center</Link></li>
                <li><Link href="#" className="hover:text-white transition">Brand Index</Link></li>
                <li><Link href="#" className="hover:text-white transition">Register Official Store</Link></li>
              </ul>
            </div>

            <div className="flex flex-col gap-4">
              <h4 className="font-semibold text-gray-200">Guide and Help</h4>
              <ul className="flex flex-col gap-3 text-sm text-gray-400">
                <li><Link href="#" className="hover:text-white transition">BeliBeli Care</Link></li>
                <li><Link href="#" className="hover:text-white transition">Term and Condition</Link></li>
                <li><Link href="#" className="hover:text-white transition">Privacy</Link></li>
                <li><Link href="#" className="hover:text-white transition">FAQ</Link></li>
              </ul>
            </div>
            
          </div>
          
          <div className="border-t border-gray-700/50 pt-8 text-center text-xs text-gray-500">
            &copy; 2021 - 2023, BeliBeli.com
          </div>
        </div>
      </div>
    </footer>
  );
}
