import React from 'react';
import { useAppContext } from '../context/AppContext';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Trash2, Copy, MessageSquareText } from 'lucide-react';

export function HistoryView() {
  const { history, clearHistory, language } = useAppContext();
  const isAr = language === 'ar';

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    alert(isAr ? 'تم النسخ!' : 'Copied!');
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="flex items-center justify-between">
        <div className="space-y-2">
          <h1 className="text-3xl font-bold tracking-tight">
            {isAr ? 'السجل' : 'History'}
          </h1>
          <p className="text-muted-foreground">
            {isAr ? 'سجل المواقف والرسائل السابقة.' : 'History of previous situations and messages.'}
          </p>
        </div>
        {history.length > 0 && (
          <Button variant="destructive" size="sm" onClick={clearHistory}>
            <Trash2 size={16} className="mr-2 rtl:mr-0 rtl:ml-2" />
            {isAr ? 'مسح السجل' : 'Clear History'}
          </Button>
        )}
      </div>

      {history.length === 0 ? (
        <div className="text-center py-24 text-muted-foreground">
          <MessageSquareText size={48} className="mx-auto mb-4 opacity-20" />
          <p>{isAr ? 'لا يوجد سجل حتى الآن.' : 'No history yet.'}</p>
        </div>
      ) : (
        <div className="space-y-4">
          {history.map(item => (
            <Card key={item.id} className="bg-[#0F0F0F] border-white/10 shadow-lg">
              <CardHeader className="pb-3 border-b border-white/5">
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-lg mb-2 text-white">{item.situation}</CardTitle>
                    <p className="text-xs text-neutral-500 font-mono tracking-wider uppercase">
                      {new Date(item.date).toLocaleString(isAr ? 'ar-EG' : 'en-US')} • {item.category}
                    </p>
                  </div>
                  <Button variant="ghost" size="icon" className="text-neutral-400 hover:text-white" onClick={() => copyToClipboard(item.result.message)}>
                    <Copy size={16} />
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="pt-4">
                <div className="p-4 bg-neutral-900/50 rounded-xl text-sm whitespace-pre-wrap font-serif italic text-neutral-300 border border-white/5">
                  {item.result.message}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
