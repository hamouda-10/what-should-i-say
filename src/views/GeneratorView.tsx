import React, { useState, useEffect } from 'react';
import { useAppContext } from '../context/AppContext';
import { CATEGORIES, TONES, PLATFORMS, LENGTHS } from '../data';
import { Button } from '../components/ui/button';
import { Textarea } from '../components/ui/textarea';
import { Input } from '../components/ui/input';
import { Card, CardContent } from '../components/ui/card';
import { ViewType } from '../components/MainLayout';
import { Loader2, Copy, RefreshCw, Share2, Sparkles, Send, Mic } from 'lucide-react';
import { GenerateResponse, HistoryItem, MessageAlternative } from '../types';

interface GeneratorViewProps {
  category?: string | null;
  navigateTo: (view: ViewType) => void;
}

export function GeneratorView({ category, navigateTo }: GeneratorViewProps) {
  const { language, addToHistory } = useAppContext();
  const isAr = language === 'ar';

  const [situation, setSituation] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(category || '');
  const [tone, setTone] = useState(TONES[0].id);
  const [platform, setPlatform] = useState(PLATFORMS[0].id);
  const [length, setLength] = useState(LENGTHS[1].id);
  const [relationship, setRelationship] = useState('');

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<GenerateResponse | null>(null);
  
  const [activeTab, setActiveTab] = useState<'main' | number>('main');

  useEffect(() => {
    const quickSit = sessionStorage.getItem('quick_situation');
    if (quickSit) {
      setSituation(quickSit);
      sessionStorage.removeItem('quick_situation');
    }
  }, []);

  const handleGenerate = async () => {
    if (!situation.trim()) return;
    setLoading(true);
    setResult(null);
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          situation,
          category: selectedCategory,
          tone,
          relationship,
          platform,
          length,
          language
        })
      });
      const data = await res.json();
      setResult(data);
      setActiveTab('main');
      
      const historyItem: HistoryItem = {
        id: Date.now().toString(),
        date: Date.now(),
        situation,
        category: selectedCategory || 'general',
        result: data
      };
      addToHistory(historyItem);
      
    } catch (err) {
      console.error(err);
      // fallback or error toast
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    // You'd want a toast here
    alert(isAr ? 'تم نسخ الرسالة!' : 'Message copied!');
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">
          {isAr ? 'مولد الرسائل' : 'Message Generator'}
        </h1>
        <p className="text-muted-foreground">
          {isAr ? 'اشرح الموقف ودع الذكاء الاصطناعي يصيغ الرسالة.' : 'Explain the situation and let AI draft the message.'}
        </p>
      </div>

      <Card className="p-6 space-y-6 glass">
        <div className="space-y-3">
          <label className="block text-[10px] text-neutral-400 mb-2 uppercase tracking-widest">
            {isAr ? 'ما هو الموقف؟' : 'What is the situation?'}
          </label>
          <Textarea 
            value={situation}
            onChange={(e) => setSituation(e.target.value)}
            placeholder={isAr ? 'مثال: أريد أن أطلب زيادة في الراتب من مديري...' : 'e.g., I want to ask my manager for a raise...'}
            className="min-h-[120px] resize-none text-base bg-neutral-900 border-white/10"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-3">
            <label className="block text-[10px] text-neutral-400 mb-2 uppercase tracking-widest">{isAr ? 'لمن هذه الرسالة؟ (اختياري)' : 'Who is this for? (Optional)'}</label>
            <Input 
              value={relationship}
              onChange={(e) => setRelationship(e.target.value)}
              placeholder={isAr ? 'مثال: مديري، صديقي، عميل جديد' : 'e.g., My manager, a friend, a new client'}
              className="bg-neutral-900 border-white/10"
            />
          </div>

          <div className="space-y-3">
            <label className="block text-[10px] text-neutral-400 mb-2 uppercase tracking-widest">{isAr ? 'النبرة' : 'Tone'}</label>
            <select 
              value={tone} 
              onChange={(e) => setTone(e.target.value)}
              className="flex h-11 w-full rounded-md border border-white/10 bg-neutral-900 px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/50"
            >
              {TONES.map(t => <option key={t.id} value={t.id}>{isAr ? t.ar : t.en}</option>)}
            </select>
          </div>

          <div className="space-y-3">
            <label className="block text-[10px] text-neutral-400 mb-2 uppercase tracking-widest">{isAr ? 'التصنيف' : 'Category'}</label>
            <select 
              value={selectedCategory} 
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="flex h-11 w-full rounded-md border border-white/10 bg-neutral-900 px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/50"
            >
              <option value="">{isAr ? 'عام' : 'General'}</option>
              {CATEGORIES.map(c => <option key={c.id} value={c.id}>{isAr ? c.titleAr : c.titleEn}</option>)}
            </select>
          </div>

          <div className="space-y-3">
            <label className="block text-[10px] text-neutral-400 mb-2 uppercase tracking-widest">{isAr ? 'المنصة / وسيلة التواصل' : 'Platform'}</label>
            <select 
              value={platform} 
              onChange={(e) => setPlatform(e.target.value)}
              className="flex h-11 w-full rounded-md border border-white/10 bg-neutral-900 px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/50"
            >
              {PLATFORMS.map(p => <option key={p.id} value={p.id}>{isAr ? p.ar : p.en}</option>)}
            </select>
          </div>
        </div>

        <Button 
          className="w-full h-12 text-lg bg-emerald-500 hover:bg-emerald-600 text-black shadow-lg shadow-emerald-500/20" 
          onClick={handleGenerate} 
          disabled={loading || !situation.trim()}
        >
          {loading ? (
            <Loader2 className="mr-2 h-5 w-5 animate-spin" />
          ) : (
            <Sparkles className="mr-2 h-5 w-5 rtl:mr-0 rtl:ml-2" />
          )}
          {isAr ? 'توليد الرسالة' : 'Generate Message'}
        </Button>
      </Card>

      {result && (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar border-b border-white/10">
            <button
              onClick={() => setActiveTab('main')}
              className={`px-4 py-2 font-medium text-sm whitespace-nowrap border-b-2 transition-colors ${activeTab === 'main' ? 'border-emerald-500 text-emerald-400' : 'border-transparent text-neutral-500 hover:text-white'}`}
            >
              {isAr ? 'الرسالة الأساسية' : 'Main Message'}
            </button>
            {result.alternatives?.map((alt, idx) => (
              <button
                key={idx}
                onClick={() => setActiveTab(idx)}
                className={`px-4 py-2 font-medium text-sm whitespace-nowrap border-b-2 transition-colors ${activeTab === idx ? 'border-emerald-500 text-emerald-400' : 'border-transparent text-neutral-500 hover:text-white'}`}
              >
                {alt.tone}
              </button>
            ))}
          </div>

          <Card className="glass relative overflow-hidden">
            <CardContent className="p-6 md:p-8 bg-neutral-900/50">
              <div className="text-xl leading-relaxed whitespace-pre-wrap font-serif italic text-neutral-200">
                {activeTab === 'main' ? result.message : result.alternatives[activeTab as number].message}
              </div>
            </CardContent>
            <div className="bg-[#0A0A0A] p-4 flex justify-end gap-2 border-t border-white/10">
              <Button variant="outline" size="sm" onClick={() => copyToClipboard(activeTab === 'main' ? result.message : result.alternatives[activeTab as number].message)} className="bg-neutral-800 text-neutral-300 border-white/5 hover:bg-neutral-700 hover:text-white">
                <Copy size={16} className="mr-2 rtl:mr-0 rtl:ml-2" />
                {isAr ? 'نسخ' : 'Copy'}
              </Button>
            </div>
          </Card>
          
          {result.suggestions && result.suggestions.length > 0 && (
            <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-6">
              <h4 className="font-semibold text-emerald-400 mb-3 flex items-center gap-2">
                <Sparkles size={16} />
                {isAr ? 'أسئلة مقترحة لتحسين الرسالة:' : 'Suggestions for improvement:'}
              </h4>
              <ul className="list-disc list-inside space-y-2 text-sm text-neutral-300">
                {result.suggestions.map((s, i) => <li key={i}>{s}</li>)}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
