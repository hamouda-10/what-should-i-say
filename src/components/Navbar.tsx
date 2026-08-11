import React from 'react';
import { MessageSquareText, Moon, Sun, Monitor, Languages, History, MessageCircle } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { ViewType } from './MainLayout';
import { Button } from './ui/button';

interface NavbarProps {
  currentView: ViewType;
  navigateTo: (view: ViewType) => void;
}

export function Navbar({ currentView, navigateTo }: NavbarProps) {
  const { language, setLanguage, theme, setTheme } = useAppContext();

  const toggleLanguage = () => {
    setLanguage(language === 'ar' ? 'en' : 'ar');
  };

  const cycleTheme = () => {
    if (theme === 'dark') setTheme('light');
    else if (theme === 'light') setTheme('system');
    else setTheme('dark');
  };

  const isAr = language === 'ar';

  return (
    <header className="sticky top-0 z-50 w-full h-16 flex items-center border-b border-white/10 bg-[#0A0A0A]/80 backdrop-blur-md">
      <div className="w-full max-w-7xl mx-auto flex items-center justify-between px-4 sm:px-6 lg:px-8">
        <div 
          className="flex items-center gap-4 cursor-pointer group" 
          onClick={() => navigateTo('home')}
        >
          <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-teal-700 rounded-xl flex items-center justify-center text-white shadow-lg shadow-emerald-900/20 group-hover:scale-105 transition-transform">
            <MessageSquareText size={20} />
          </div>
          <div className="flex flex-col">
            <h1 className="text-xl font-bold tracking-tight text-white">
              {isAr ? 'ماذا أقول؟' : 'What Should I Say?'}
            </h1>
            <span className="text-[10px] text-neutral-500 uppercase tracking-widest font-mono" dir="ltr">
              What Should I Say?
            </span>
          </div>
        </div>

        <nav className="hidden md:flex items-center gap-2 bg-neutral-900 rounded-full p-1 border border-white/5">
          <button 
            onClick={() => navigateTo('generator')}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${currentView === 'generator' ? 'bg-white/10 text-white shadow-sm' : 'text-neutral-400 hover:text-white'}`}
          >
            {isAr ? 'إنشاء رسالة' : 'Generate'}
          </button>
          <button 
            onClick={() => navigateTo('chat')}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${currentView === 'chat' ? 'bg-white/10 text-white shadow-sm' : 'text-neutral-400 hover:text-white'}`}
          >
            {isAr ? 'المستشار الذكي' : 'AI Coach'}
          </button>
          <button 
            onClick={() => navigateTo('analyzer')}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${currentView === 'analyzer' ? 'bg-white/10 text-white shadow-sm' : 'text-neutral-400 hover:text-white'}`}
          >
            {isAr ? 'تحليل الرسائل' : 'Analyzer'}
          </button>
        </nav>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 pr-6 border-r border-white/10">
            <Button variant="ghost" size="icon" onClick={() => navigateTo('history')} title={isAr ? 'السجل' : 'History'} className="text-neutral-400 hover:text-white hover:bg-white/5">
              <History size={18} />
            </Button>
            <Button variant="ghost" size="icon" onClick={cycleTheme} title="Toggle Theme" className="text-neutral-400 hover:text-white hover:bg-white/5">
              {theme === 'dark' ? <Moon size={18} /> : theme === 'light' ? <Sun size={18} /> : <Monitor size={18} />}
            </Button>
          </div>
          <div className="flex items-center gap-3">
            <button onClick={toggleLanguage} className="w-8 h-8 rounded-full bg-neutral-900 flex items-center justify-center hover:bg-neutral-800 transition-colors border border-white/5 text-white">
              <span className="text-xs font-bold">{isAr ? 'EN' : 'AR'}</span>
            </button>
            <div className="hidden sm:flex flex-col items-end text-[10px] text-neutral-500 font-mono leading-tight">
              <span>BY ABDELRAHMAN</span>
              <span>HAMOUDA</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
