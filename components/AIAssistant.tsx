
import React, { useState, useRef, useEffect } from 'react';
import { X, Send, Sparkles, Share2 } from 'lucide-react';
import { getAIRecommendations } from '../services/geminiService';
import { ChatMessage } from '../types';

interface AIAssistantProps {
  isOpen: boolean;
  onClose: () => void;
}

const AIAssistant: React.FC<AIAssistantProps> = ({ isOpen, onClose }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [lang, setLang] = useState('pt');
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const currentLang = localStorage.getItem('welvicha_lang') || 'pt';
    setLang(currentLang);
    
    const welcomeTexts: Record<string, string> = {
      'pt': 'Seja bem-vindo. Sou o Consultor Welvicha. Como posso ajudar?',
      'en': 'Welcome. I am the Welvicha Consultant. How can I help you?',
      'fr': 'Bienvenue. Je suis le consultant Welvicha. Comment puis-je vous aider?',
      'es': 'Bienvenido. Soy el Consultor Welvicha. ¿Cómo posso ajudá-lo?',
      'kmb': 'Uakidile. Ngala mukuatatei ua Welvicha. Ihi i uandala?',
      'ln': 'Mbote. Nazali mosungi ya Welvicha. Olingi nini?',
      'umb': 'Uayidile. Ndala ukuatati vo Welvicha. Nye oyonola?'
    };

    if (messages.length === 0) {
      setMessages([{ role: 'model', text: welcomeTexts[currentLang] || welcomeTexts['pt'] }]);
    }
  }, [isOpen]);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;
    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsLoading(true);
    const response = await getAIRecommendations(userMsg, lang);
    setMessages(prev => [...prev, { role: 'model', text: response }]);
    setIsLoading(false);
  };

  const handleShare = async () => {
    const lastAIResponse = [...messages].reverse().find(m => m.role === 'model')?.text;
    const shareText = lastAIResponse 
      ? `Olha esta recomendação da Welvicha On:\n\n"${lastAIResponse}"\n\nVê mais em:` 
      : "Estou a usar o Consultor Welvicha para descobrir o melhor de Angola! Vê aqui:";
    
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Welvicha On - Dica de Especialista',
          text: shareText,
          url: window.location.href,
        });
      } catch (err) {
        console.log('Share failed', err);
      }
    } else {
      navigator.clipboard.writeText(`${shareText} ${window.location.href}`);
      alert('Link e recomendação copiados para a área de transferência!');
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-300">
      <div className="relative w-full max-w-lg h-[650px] max-h-[90vh] bg-[#0c051a] rounded-[40px] border border-white/10 shadow-[0_0_100px_rgba(124,58,237,0.2)] flex flex-col overflow-hidden animate-in slide-in-from-bottom-10">
        <div className="p-8 bg-indigo-600 flex items-center justify-between shadow-lg relative z-10">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-white/20 rounded-2xl">
              <Sparkles className="w-6 h-6 text-white animate-pulse" />
            </div>
            <div>
              <h3 className="text-white font-black text-lg uppercase tracking-tight leading-none">Consultor Welvicha</h3>
              <p className="text-[10px] text-white/70 font-bold uppercase tracking-[0.3em] mt-1">Inteligência Artificial de Angola</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button 
              onClick={handleShare}
              className="text-white hover:bg-white/20 p-3 rounded-2xl transition-all"
              title="Partilhar"
            >
              <Share2 className="w-5 h-5" />
            </button>
            <button onClick={onClose} className="text-white hover:bg-red-500 p-3 rounded-2xl transition-all">
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>
        
        <div ref={scrollRef} className="flex-1 overflow-y-auto p-8 space-y-6 scroll-smooth bg-gradient-to-b from-[#0c051a] to-[#05020a] no-scrollbar">
          {messages.map((m, i) => (
            <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[85%] p-5 rounded-[24px] text-sm leading-relaxed ${m.role === 'user' ? 'bg-indigo-600 text-white rounded-br-none shadow-xl' : 'bg-[#1a1436] text-indigo-50 border border-white/5 rounded-bl-none shadow-md'}`}>
                {m.text}
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-[#1a1436] p-5 rounded-[24px] flex gap-2 items-center">
                <div className="w-2 h-2 bg-indigo-600 rounded-full animate-bounce" />
                <div className="w-2 h-2 bg-indigo-600 rounded-full animate-bounce [animation-delay:0.2s]" />
                <div className="w-2 h-2 bg-indigo-600 rounded-full animate-bounce [animation-delay:0.4s]" />
              </div>
            </div>
          )}
        </div>
        
        <div className="p-6 bg-[#0a0514] border-t border-white/5 flex gap-4">
          <input 
            type="text" 
            value={input} 
            onChange={(e) => setInput(e.target.value)} 
            onKeyDown={(e) => e.key === 'Enter' && handleSend()} 
            placeholder="Pergunte-me sobre filmes angolanos..." 
            className="flex-1 bg-[#1a1436] border border-white/10 rounded-[20px] px-6 py-4 text-sm text-white focus:outline-none focus:border-indigo-600 transition-all placeholder:text-white/20" 
          />
          <button 
            onClick={handleSend} 
            disabled={isLoading || !input.trim()} 
            className="p-4 bg-indigo-600 rounded-2xl text-white hover:bg-indigo-700 active:scale-90 transition-all disabled:opacity-50 shadow-xl shadow-indigo-900/20"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default AIAssistant;
