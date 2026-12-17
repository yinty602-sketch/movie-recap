import React from 'react';
import { BottomNav } from './BottomNav';

interface Props {
  children: React.ReactNode;
  title?: string;
  showNav?: boolean;
}

export function MobileLayout({ children, title, showNav = true }: Props) {
  return (
    <div className="min-h-screen bg-black text-white flex justify-center">
      {/* Mobile frame /}
      <div className="w-full max-w-[430px] min-h-screen bg-[#0A0A0A] relative overflow-hidden">
        {title && (
          <header className="sticky top-0 z-20 bg-[#0A0A0A]/95 backdrop-blur border-b border-white/10 px-4 py-3">
            <h1 className="text-base font-semibold text-white">{title}</h1>
          </header>
        )}
        {/ Content area with bottom nav spacing */}
        <main className={`${showNav ? 'pb-20' : 'pb-6'} overflow-y-auto h-screen`}>
          {children}
        </main>
        {showNav && <BottomNav />}
      </div>
    </div>
  );
}
