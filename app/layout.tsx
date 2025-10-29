import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Link from 'next/link';
import Navbar from './components/Navbar';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Spacie',
  description: 'Spacie — claim, explore and earn across EVM chains',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-[#0B1020] text-white`}>
        <Navbar />
        <main className="w-full px-0 md:px-0 py-0 pt-20">
          {children}
        </main>
        <footer className="border-t border-white/10 py-10 text-center text-sm text-white/70">
          <div className="max-w-6xl mx-auto px-6">
            <div className="mb-3 font-semibold tracking-wide">Spacie</div>
            <div className="text-white/50 mb-4">Claim beautifully. Built for EVM.</div>
            <div className="flex justify-center gap-6 text-white/50 text-xs">
              <Link href="/check-eligibility" className="hover:text-white">Eligibility</Link>
              <Link href="/claim" className="hover:text-white">Claim</Link>
            </div>
            <div className="mt-6 text-white/40 text-xs">© {new Date().getFullYear()} Spacie. All rights reserved.</div>
          </div>
        </footer>
      </body>
    </html>
  );
}
