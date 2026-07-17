'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export function Navigation() {
  const pathname = usePathname();

  return (
    <nav className="flex items-center gap-4 sm:gap-6 text-sm font-medium text-[#6B7280] h-full">
      <Link 
        href="/" 
        className={`flex items-center h-full px-1 ${pathname === '/' ? 'text-[#1E3A8A] border-b-2 border-[#1E3A8A]' : 'hover:text-[#1E3A8A] border-b-2 border-transparent'}`}
      >
        Home
      </Link>
      <Link 
        href="/main" 
        className={`flex items-center h-full px-1 ${pathname === '/main' ? 'text-[#1E3A8A] border-b-2 border-[#1E3A8A]' : 'hover:text-[#1E3A8A] border-b-2 border-transparent'}`}
      >
        App
      </Link>
      <Link 
        href="/privacy" 
        className={`flex items-center h-full px-1 ${pathname === '/privacy' ? 'text-[#1E3A8A] border-b-2 border-[#1E3A8A]' : 'hover:text-[#1E3A8A] border-b-2 border-transparent'}`}
      >
        Privacy
      </Link>
      <Link 
        href="/delete-data" 
        className={`flex items-center h-full px-1 ${pathname === '/delete-data' ? 'text-[#1E3A8A] border-b-2 border-[#1E3A8A]' : 'hover:text-[#1E3A8A] border-b-2 border-transparent'}`}
      >
        Data Deletion
      </Link>
    </nav>
  );
}
