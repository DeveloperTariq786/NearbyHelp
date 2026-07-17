import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Link from 'next/link';
import { Shield, Trash2, MapPin, Heart } from 'lucide-react';
import { Navigation } from '@/components/Navigation';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'NearbyHelp - Privacy & Data',
  description: 'Privacy policy and data deletion request portal for NearbyHelp.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.className} h-full`}>
      <body className="bg-[#F9FAFB] text-[#111827] h-full flex flex-col m-0 overflow-hidden font-sans">
        <header className="h-16 px-4 sm:px-8 flex items-center justify-between bg-white border-b border-[#E5E7EB] shrink-0">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-[#1E3A8A] text-white flex items-center justify-center overflow-hidden transition-colors shadow-sm relative shrink-0">
               <Heart className="w-4 h-4 absolute top-1.5 right-1.5 opacity-90" strokeWidth={2.5} />
               <MapPin className="w-5 h-5 absolute bottom-1 left-1" strokeWidth={2.5} />
            </div>
            <span className="font-bold text-xl tracking-tight text-[#1E3A8A] hidden sm:block">NearbyHelp</span>
          </Link>
          <Navigation />
        </header>
        <main className="flex-grow p-4 sm:p-8 overflow-y-auto">
          <div className="max-w-5xl mx-auto flex flex-col gap-8">
             {children}
          </div>
        </main>
        <footer className="h-12 px-8 flex items-center justify-between text-[11px] text-[#9CA3AF] bg-white border-t border-[#E5E7EB] shrink-0 uppercase tracking-widest hidden sm:flex">
          <div>&copy; {new Date().getFullYear()} NearbyHelp Version 2.4.0-Stable</div>
          <div className="flex gap-8">
            <span>Privacy Policy</span>
            <span>Terms of Service</span>
            <span>Data Encryption Protocol v3</span>
          </div>
        </footer>
      </body>
    </html>
  );
}
