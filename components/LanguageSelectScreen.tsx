
import React from 'react';
import { Languages, Check, ArrowLeft, Sparkles, ChevronDown } from 'lucide-react';
import { Language } from '../types';
import { LANGUAGES } from '../constants';

interface LanguageSelectScreenProps {
  currentLanguage: string;
  onSelect: (langCode: string) => void;
  onBack: () => void;
  isInitial?: boolean;
}

const LanguageSelectScreen: React.FC<LanguageSelectScreenProps> = ({ currentLanguage, onSelect, onBack, isInitial = false }) => {
  return (
    <div className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-[#0a0514]">
      {/* Background Cinematográfico */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1542204172-3c35017290f6?q=80&w=2071&auto=format&fit=crop" 
          className="w-full h-full object-cover opacity-20 grayscale blur-sm"
          alt="Angolan Cinema"
        />
        <div className="absolute inset-0 bg-gradient-to-tr from-[#0a0514] via-[#0a0514]/95 to-violet-950/20" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 md:px-12 py-10 md:py-20 flex flex-col h-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 md:gap-16 items-start flex-1">
          
          <div className="lg:col-span-8 space-y-8 md:space-y-12 flex flex-col h-full">
            <div>
              {!isInitial && (
                <button onClick={onBack} className="flex items-center gap-2 text-indigo-300/40 hover:text-white mb-8 group bg-white/5 px-4 py-2 rounded-full border border-white/5 transition-all">
                  <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                  <span className="text-[10px] font-black uppercase tracking-widest">Voltar</span>
                </button>
              )}
              
              <div className="flex items-center gap-3 mb-4">
                 <div className="w-10 h-10 rounded-xl bg-violet-600/20 border border-violet-500/30 flex items-center justify-center">
                    <Languages className="w-5 h-5 text-violet-500" />
                 </div>
                 <span className="text-xs font-black text-violet-400 uppercase tracking-widest text-shadow-glow">Global Welvicha</span>
              </div>

              <h1 className="text-4xl md:text-7xl font-modern font-black text-white uppercase tracking-tighter leading-none mb-6">
                Escolha o seu <br/><span className="text-violet-500 underline decoration-violet-500/20">Idioma Nacional</span>
              </h1>
            </div>

            {/* Container de Grid com Scroll Interno para evitar que idiomas "desapareçam" em ecrãs pequenos */}
            <div className="relative flex-1">
               <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 max-h-[50vh] lg:max-h-none overflow-y-auto pr-2 no-scrollbar pb-10">
                {LANGUAGES.map((lang) => {
                  const isSelected = currentLanguage === lang.code;
                  return (
                    <button
                      key={lang.id}
                      onClick={() => onSelect(lang.code)}
                      className={`relative p-6 md:p-8 rounded-[32px] border transition-all duration-500 text-left overflow-hidden group active:scale-95 ${
                        isSelected 
                        ? 'bg-violet-600/30 border-violet-500 shadow-[0_0_40px_rgba(124,58,237,0.3)] scale-105 backdrop-blur-xl' 
                        : 'bg-white/5 backdrop-blur-md border-white/5 hover:bg-white/10 hover:border-white/20'
                      }`}
                    >
                      <div className="flex flex-col relative z-10">
                        <span className={`text-[10px] font-black uppercase tracking-widest mb-1 ${isSelected ? 'text-violet-300' : 'text-indigo-300/20'}`}>
                          {lang.name}
                        </span>
                        <span className={`text-xl md:text-2xl font-black tracking-tight transition-colors ${isSelected ? 'text-white' : 'text-white/60 group-hover:text-white'}`}>
                          {lang.nativeName}
                        </span>
                      </div>
                      
                      {isSelected && (
                        <div className="absolute top-6 right-6 md:top-8 md:right-8 bg-violet-500 p-1.5 rounded-full shadow-lg animate-in zoom-in-50 duration-300">
                          <Check className="w-3 h-3 text-white stroke-[4px]" />
                        </div>
                      )}

                      {/* Decoração sutil de fundo para os idiomas nacionais */}
                      {['kmb', 'ln', 'umb'].includes(lang.code) && !isSelected && (
                        <div className="absolute -bottom-2 -right-2 opacity-[0.03] rotate-12">
                          <Sparkles className="w-20 h-20 text-white" />
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
              
              {/* Indicador de que há mais conteúdo abaixo em Mobile */}
              <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-[#0a0514] to-transparent pointer-events-none md:hidden flex justify-center items-end">
                 <ChevronDown className="text-violet-500 w-6 h-6 animate-bounce mb-2" />
              </div>
            </div>
          </div>

          {/* LATERAL VISUAL */}
          <div className="hidden lg:flex lg:col-span-4 flex-col items-center justify-center pt-20">
             <div className="relative group">
                <div className="absolute -inset-10 bg-violet-600/20 rounded-full blur-[100px] animate-pulse" />
                <div className="relative w-64 h-96 bg-white/5 backdrop-blur-2xl rounded-[40px] border border-white/20 overflow-hidden shadow-3xl transform -rotate-3 group-hover:rotate-0 transition-all duration-1000 ease-out">
                  <img 
                    src="https://images.unsplash.com/photo-1594909122845-11baa439b7bf?q=80&w=2070&auto=format&fit=crop" 
                    className="w-full h-full object-cover opacity-40 mix-blend-screen saturate-150"
                    alt="Cinema Cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0514] via-transparent to-white/10" />
                  <div className="absolute bottom-10 left-0 w-full px-10 text-center">
                    <p className="text-[10px] font-black text-violet-500 uppercase tracking-widest mb-2">Angola On</p>
                    <h3 className="text-white font-modern font-black text-lg uppercase tracking-tighter">O cinema que fala a sua língua</h3>
                  </div>
                </div>
                <div className="absolute -top-6 -right-6 bg-violet-600 text-white p-5 rounded-3xl shadow-2xl">
                   <Sparkles className="w-8 h-8" />
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LanguageSelectScreen;
