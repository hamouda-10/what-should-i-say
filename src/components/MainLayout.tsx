import React, { useState } from 'react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { HomeView } from '../views/HomeView';
import { GeneratorView } from '../views/GeneratorView';
import { ChatView } from '../views/ChatView';
import { AnalyzerView } from '../views/AnalyzerView';
import { HistoryView } from '../views/HistoryView';
import { useAppContext } from '../context/AppContext';
import { motion, AnimatePresence } from 'motion/react';

export type ViewType = 'home' | 'generator' | 'chat' | 'analyzer' | 'history';

export function MainLayout() {
  const [currentView, setCurrentView] = useState<ViewType>('home');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const navigateTo = (view: ViewType, category?: string) => {
    if (category) setSelectedCategory(category);
    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground transition-colors duration-300">
      <Navbar currentView={currentView} navigateTo={navigateTo} />
      
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative">
        <AnimatePresence mode="wait">
          {currentView === 'home' && (
            <motion.div key="home" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.2 }}>
              <HomeView navigateTo={navigateTo} />
            </motion.div>
          )}
          {currentView === 'generator' && (
            <motion.div key="generator" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.2 }}>
              <GeneratorView category={selectedCategory} navigateTo={navigateTo} />
            </motion.div>
          )}
          {currentView === 'chat' && (
            <motion.div key="chat" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.2 }}>
              <ChatView />
            </motion.div>
          )}
          {currentView === 'analyzer' && (
            <motion.div key="analyzer" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.2 }}>
              <AnalyzerView />
            </motion.div>
          )}
          {currentView === 'history' && (
            <motion.div key="history" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.2 }}>
              <HistoryView />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <Footer />
    </div>
  );
}
