import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { Button } from '../components/ui/button';
import { Textarea } from '../components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Search, Loader2, CheckCircle2, AlertTriangle, ArrowRight } from 'lucide-react';
import { AnalyzeResponse } from '../types';

export function AnalyzerView() {
  const { language } = useAppContext();
  const isAr = language === 'ar';
  
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AnalyzeResponse | null>(null);

  const handleAnalyze = async () => {
    if (!message.trim()) return;
    setLoading(true);
    setResult(null);

    try {
      const res = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message, language })
      });
      const data = await res.json();
      setResult(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-emerald-500';
    if (score >= 50) return 'text-amber-500';
    return 'text-red-500';
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">
          {isAr ? 'مُحلل الرسائل' : 'Message Analyzer'}
        </h1>
        <p className="text-muted-foreground">
          {isAr 
            ? 'ضع رسالتك هنا وسيقوم الذكاء الاصطناعي بتقييمها واقتراح تحسينات.' 
            : 'Paste your message here and AI will evaluate it and suggest improvements.'}
        </p>
      </div>

      <Card className="p-6 space-y-4 bg-neutral-900/50 border-white/5">
        <h3 className="text-xs font-bold text-neutral-500 uppercase tracking-widest mb-2">{isAr ? 'رسالتك الحالية' : 'Your current message'}</h3>
        <Textarea 
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder={isAr ? 'انسخ رسالتك هنا...' : 'Paste your message here...'}
          className="min-h-[150px] text-base bg-neutral-900 border-white/10 text-white"
        />
        <Button onClick={handleAnalyze} disabled={loading || !message.trim()} className="w-full h-12 bg-emerald-500 hover:bg-emerald-600 text-black shadow-lg shadow-emerald-500/20">
          {loading ? <Loader2 className="mr-2 h-5 w-5 animate-spin" /> : <Search className="mr-2 h-5 w-5 rtl:mr-0 rtl:ml-2" />}
          {isAr ? 'تحليل الرسالة' : 'Analyze Message'}
        </Button>
      </Card>

      {result && (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <Card className="p-6 bg-neutral-900/50 border border-white/5 rounded-2xl">
            <h3 className="text-xs font-bold text-neutral-500 uppercase tracking-widest mb-6">
              {isAr ? 'تحليل الذكاء الاصطناعي' : 'AI Analysis'}
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
              {[
                { label: isAr ? 'الاحترافية' : 'Professionalism', val: result.scores.professionalism, color: 'bg-emerald-500', text: 'text-emerald-400' },
                { label: isAr ? 'الوضوح' : 'Clarity', val: result.scores.clarity, color: 'bg-blue-500', text: 'text-blue-400' },
                { label: isAr ? 'التهذيب' : 'Politeness', val: result.scores.politeness, color: 'bg-purple-500', text: 'text-purple-400' },
                { label: isAr ? 'الثقة' : 'Confidence', val: result.scores.confidence, color: 'bg-amber-500', text: 'text-amber-400' },
              ].map(s => (
                <div key={s.label} className="space-y-3">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-neutral-400 uppercase">{s.label}</span>
                    <span className={`${s.text} font-bold`}>{s.val}%</span>
                  </div>
                  <div className="w-full bg-neutral-800 h-1.5 rounded-full overflow-hidden">
                    <div className={`${s.color} h-full transition-all duration-1000`} style={{ width: `${s.val}%` }}></div>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <div className="grid md:grid-cols-2 gap-6">
            <Card className="bg-[#0F0F0F] border border-white/10 rounded-2xl p-6 shadow-2xl flex flex-col">
              <div className="flex items-center gap-2 mb-6 pb-4 border-b border-white/5">
                <AlertTriangle className="text-amber-500" size={16} />
                <span className="text-sm font-semibold tracking-wide text-white">{isAr ? 'الملاحظات والمشاكل' : 'Issues & Notes'}</span>
              </div>
              <div className="flex-1">
                {result.issues && result.issues.length > 0 ? (
                  <ul className="space-y-3">
                    {result.issues.map((issue, i) => (
                      <li key={i} className="flex gap-3 text-sm text-neutral-300">
                        <span className="text-amber-500 shrink-0 mt-0.5">•</span>
                        <span className="leading-relaxed">{issue}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div className="flex items-center gap-2 text-emerald-500">
                    <CheckCircle2 size={16} />
                    <span>{isAr ? 'لا توجد مشاكل كبيرة.' : 'No major issues.'}</span>
                  </div>
                )}
              </div>
            </Card>

            <Card className="bg-[#0F0F0F] border border-white/10 rounded-2xl p-6 shadow-2xl flex flex-col">
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/5">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                  <span className="text-sm font-semibold tracking-wide text-white">{isAr ? 'النسخة المقترحة' : 'Suggested Version'}</span>
                </div>
                <Button variant="ghost" size="sm" className="h-7 text-xs text-neutral-400 hover:text-white" onClick={() => {
                  navigator.clipboard.writeText(result.improvedMessage);
                  alert(isAr ? 'تم النسخ!' : 'Copied!');
                }}>
                  {isAr ? 'نسخ' : 'Copy'}
                </Button>
              </div>
              <div className="flex-1 text-lg leading-relaxed text-neutral-200 font-serif italic whitespace-pre-wrap">
                {result.improvedMessage}
              </div>
              
              <div className="mt-6 pt-6 border-t border-white/5 flex flex-wrap gap-2">
                <span className="text-xs text-neutral-500 w-full mb-1 uppercase tracking-widest">{isAr ? 'صياغة سريعة' : 'Quick Refine'}</span>
                {['أكثر احترافية', 'أكثر وداً', 'أقصر', 'أطول'].map(action => (
                  <Button key={action} variant="outline" size="sm" className="bg-neutral-800 border-white/5 text-neutral-300 hover:text-white hover:bg-neutral-700 h-8 text-xs"
                    onClick={async () => {
                      try {
                        const res = await fetch('/api/refine', {
                          method: 'POST',
                          headers: { 'Content-Type': 'application/json' },
                          body: JSON.stringify({ originalMessage: result.improvedMessage, instruction: action, language })
                        });
                        const data = await res.json();
                        if (data.message) {
                          setResult({ ...result, improvedMessage: data.message });
                        }
                      } catch(e) {}
                    }}
                  >
                    {action}
                  </Button>
                ))}
              </div>
            </Card>
          </div>
        </div>
      )}
    </div>
  );
}
