import React, { useState, useRef, useEffect } from 'react';
import { useAppContext } from '../context/AppContext';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Card } from '../components/ui/card';
import { Send, User, Bot, Loader2 } from 'lucide-react';
import { ChatMessage } from '../types';

export function ChatView() {
  const { language } = useAppContext();
  const isAr = language === 'ar';
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const endOfMessagesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endOfMessagesRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const newMsgs = [...messages, { role: 'user', parts: [{ text: input }] } as ChatMessage];
    setMessages(newMsgs);
    setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: newMsgs, language })
      });
      const data = await res.json();
      
      setMessages([...newMsgs, { role: 'model', parts: [{ text: data.text }] } as ChatMessage]);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto h-[calc(100vh-140px)] flex flex-col">
      <div className="space-y-2 mb-6">
        <h1 className="text-3xl font-bold tracking-tight">
          {isAr ? 'مستشار الذكاء الاصطناعي' : 'AI Coach'}
        </h1>
        <p className="text-muted-foreground">
          {isAr ? 'تحدث معي عن الموقف وسأساعدك في اختيار أفضل الكلمات.' : 'Tell me about the situation and I will help you find the right words.'}
        </p>
      </div>

      <Card className="flex-1 flex flex-col overflow-hidden bg-[#0A0A0A]/50 border-white/5 rounded-3xl">
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {messages.length === 0 && (
            <div className="h-full flex flex-col items-center justify-center text-center opacity-50 space-y-4">
              <div className="w-16 h-16 rounded-2xl bg-neutral-900 border border-white/5 flex items-center justify-center text-neutral-400">
                <Bot size={32} />
              </div>
              <p className="text-lg max-w-sm">{isAr ? 'مرحباً! كيف يمكنني مساعدتك في التواصل اليوم؟' : 'Hello! How can I help you communicate today?'}</p>
            </div>
          )}
          {messages.map((msg, idx) => (
            <div key={idx} className={`flex gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
              <div className={`w-10 h-10 shrink-0 rounded-full flex items-center justify-center shadow-lg ${msg.role === 'user' ? 'bg-emerald-500 text-black shadow-emerald-500/20' : 'bg-neutral-900 border border-white/10 text-white'}`}>
                {msg.role === 'user' ? <User size={18} /> : <Bot size={18} />}
              </div>
              <div className={`max-w-[80%] rounded-2xl px-5 py-4 whitespace-pre-wrap text-[15px] leading-relaxed shadow-sm ${msg.role === 'user' ? 'bg-neutral-800 text-white border border-white/5' : 'bg-[#0F0F0F] text-neutral-200 border border-white/10 font-serif italic'}`}>
                {msg.parts[0].text}
              </div>
            </div>
          ))}
          {loading && (
            <div className={`flex gap-4`}>
              <div className={`w-10 h-10 shrink-0 rounded-full flex items-center justify-center bg-neutral-900 border border-white/10 text-white`}>
                <Bot size={18} />
              </div>
              <div className={`max-w-[80%] rounded-2xl px-5 py-4 bg-[#0F0F0F] border border-white/10 text-neutral-400 flex items-center gap-3`}>
                <Loader2 size={16} className="animate-spin text-emerald-500" />
                <span className="text-sm">
                  {isAr ? 'جاري التفكير...' : 'Thinking...'}
                </span>
              </div>
            </div>
          )}
          <div ref={endOfMessagesRef} />
        </div>

        <div className="p-6 bg-[#0A0A0A]/80 backdrop-blur-xl border-t border-white/5">
          <form 
            onSubmit={(e) => { e.preventDefault(); handleSend(); }}
            className="flex relative max-w-3xl mx-auto"
          >
            <Input 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={isAr ? 'اكتب رسالتك هنا...' : 'Type your message here...'}
              className="w-full h-14 bg-neutral-900 border-white/10 rounded-2xl py-4 px-6 rtl:pl-16 ltr:pr-16 text-white focus-visible:ring-emerald-500/50 focus-visible:border-emerald-500/50 shadow-inner text-base"
            />
            <Button 
              type="submit" 
              size="icon" 
              disabled={!input.trim() || loading}
              className="absolute h-10 w-10 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-black shadow-lg shadow-emerald-500/20 top-2 rtl:left-2 ltr:right-2"
            >
              <Send size={18} className={isAr ? "rotate-180" : ""} />
            </Button>
          </form>
        </div>
      </Card>
    </div>
  );
}
