import React from 'react';
import { useAppContext } from '../context/AppContext';

export function Footer() {
  const { language } = useAppContext();
  const isAr = language === 'ar';

  return (
    <footer className="h-10 bg-black border-t border-white/5 flex items-center justify-between px-4 sm:px-6 lg:px-8 text-[10px] text-neutral-600 font-mono mt-auto">
      <div className="w-full max-w-7xl mx-auto flex items-center justify-between">
        <div className="hidden sm:block">AI ENGINE: GEMINI 2.5 FLASH • STATUS: READY</div>
        <div className="text-center w-full sm:w-auto">&copy; {new Date().getFullYear()} DESIGNED & DEVELOPED BY ABDELRAHMAN HAMOUDA</div>
        <div className="hidden sm:block">V 1.0.0 PREMIUM</div>
      </div>
    </footer>
  );
}
