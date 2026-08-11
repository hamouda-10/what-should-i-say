import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { CATEGORIES } from '../data';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Card, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { ViewType } from '../components/MainLayout';
import { Send, MessageSquareText, Search, Zap } from 'lucide-react';
import { motion } from 'motion/react';

interface HomeViewProps {
  navigateTo: (view: ViewType, category?: string) => void;
}

export function HomeView({ navigateTo }: HomeViewProps) {
  const { language } = useAppContext();
  const isAr = language === 'ar';
  const [quickInput, setQuickInput] = useState('');

  const handleQuickSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (quickInput.trim()) {
      // Store in session storage to pick up in generator view
      sessionStorage.setItem('quick_situation', quickInput);
      navigateTo('generator');
    }
  };

  return (
    <div className="flex flex-col gap-12 pb-12">
      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center text-center pt-20 pb-12 space-y-8">
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-700 flex items-center justify-center text-black shadow-lg shadow-emerald-900/20 mb-2"
        >
          <MessageSquareText size={32} />
        </motion.div>
        <h1 className="text-4xl md:text-6xl font-light tracking-tight text-white leading-tight">
          {isAr ? 'مش عارف تقول إيه؟' : "Don't know what to say?"}
        </h1>
        <p className="text-lg md:text-xl text-neutral-400 max-w-2xl font-light">
          {isAr 
            ? 'خلّي الذكاء الاصطناعي يساعدك تقولها بالطريقة الصح في أي موقف.' 
            : 'Let AI help you say it perfectly in any situation.'}
        </p>

        <form onSubmit={handleQuickSubmit} className="w-full max-w-3xl mt-8 flex relative">
          <Input 
            value={quickInput}
            onChange={(e) => setQuickInput(e.target.value)}
            placeholder={isAr ? "احكيلي موقفك... ماذا تريد أن تقول؟" : "Tell me the situation you need help with..."}
            className="h-16 pl-6 pr-16 text-lg rounded-2xl bg-neutral-900 border border-white/10 text-white focus-visible:ring-emerald-500/50 focus-visible:border-emerald-500/50 shadow-inner w-full"
          />
          <Button 
            type="submit" 
            size="icon" 
            className="absolute right-3 top-3 h-10 w-10 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-black shadow-lg shadow-emerald-500/20 rtl:right-auto rtl:left-3"
          >
            <Send size={18} className={isAr ? "rotate-180" : ""} />
          </Button>
        </form>
        
        <div className="flex gap-4 mt-8">
          <Button variant="outline" className="bg-neutral-900/50 border-white/10 text-neutral-300 hover:text-white hover:bg-white/5 rounded-full px-6" onClick={() => navigateTo('chat')}>
            <Zap size={16} className="mr-2 rtl:mr-0 rtl:ml-2 text-emerald-500" />
            {isAr ? 'اسأل المستشار الذكي' : 'Ask AI Coach'}
          </Button>
          <Button variant="outline" className="bg-neutral-900/50 border-white/10 text-neutral-300 hover:text-white hover:bg-white/5 rounded-full px-6" onClick={() => navigateTo('analyzer')}>
            <Search size={16} className="mr-2 rtl:mr-0 rtl:ml-2 text-blue-500" />
            {isAr ? 'تحليل رسالة' : 'Analyze a Message'}
          </Button>
        </div>
      </section>

      {/* Categories */}
      <section className="space-y-6">
        <h2 className="text-2xl font-semibold tracking-tight">
          {isAr ? 'أو اختر من التصنيفات' : 'Or choose a category'}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {CATEGORIES.map((cat, i) => (
            <motion.div 
              key={cat.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: i * 0.05 }}
            >
              <Card 
                className="cursor-pointer hover:border-primary/50 transition-colors h-full"
                onClick={() => navigateTo('generator', cat.id)}
              >
                <CardHeader>
                  <div className={`w-12 h-12 rounded-lg ${cat.bg} ${cat.color} flex items-center justify-center mb-4`}>
                    <cat.icon size={24} />
                  </div>
                  <CardTitle className="text-lg">{isAr ? cat.titleAr : cat.titleEn}</CardTitle>
                  <CardDescription>{isAr ? cat.descriptionAr : cat.descriptionEn}</CardDescription>
                </CardHeader>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
