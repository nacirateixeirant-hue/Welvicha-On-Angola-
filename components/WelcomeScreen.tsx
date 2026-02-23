
import React, { useEffect, useState } from 'react';
import { Sparkles } from 'lucide-react';
import Logo from './Logo';

interface WelcomeScreenProps {
  onFinished: () => void;
}

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onFinished }) => {
  const [isExiting, setIsExiting] = useState(false);
  const [showSlogan, setShowSlogan] = useState(false);

  useEffect(() => {
    const sloganTimer = setTimeout(() => setShowSlogan(true), 800);
    const exitTimer = setTimeout(() => setIsExiting(true), 3000);
    const finishTimer = setTimeout(onFinished, 3800);

    return () => {
      clearTimeout(sloganTimer);
      clearTimeout(exitTimer);
      clearTimeout(finishTimer);
    };
  }, [onFinished]);

  return (
    <div className={`fixed inset-0 z-[200] flex items-center justify-center bg-[#0a0514] transition-opacity duration-1000 ease-in-out ${isExiting ? 'opacity-0' : 'opacity-100'}`}>
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-violet-600/10 rounded-full blur-[120px] animate-pulse" />
      </div>

      <div className="relative z-10 text-center space-y-8 flex flex-col items-center">
        <div className="animate-in zoom-in-95 fade-in duration-1000 ease-out flex flex-col items-center">
          <div className="flex items-center gap-2 mb-10">
            <Sparkles className="text-violet-500 w-6 h-6 animate-pulse" />
            <span className="text-[10px] font-bold text-violet-400 uppercase tracking-[0.5em]">Angola em Destaque</span>
          </div>
          
          <Logo size="huge" showText={true} className="scale-125" />
        </div>

        <div className={`transition-all duration-1000 transform mt-10 ${showSlogan ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          <p className="text-indigo-100/40 text-sm md:text-base font-black uppercase tracking-[0.3em] italic">
            O melhor de Angola você encontra aqui.
          </p>
        </div>

        <div className="w-48 h-[2px] bg-white/5 rounded-full overflow-hidden mt-12">
          <div className="h-full bg-violet-600 animate-[loading_3.5s_ease-in-out_forwards]" />
        </div>
      </div>

      <style>{`
        @keyframes loading {
          0% { width: 0%; }
          100% { width: 100%; }
        }
      `}</style>
    </div>
  );
};

export default WelcomeScreen;
