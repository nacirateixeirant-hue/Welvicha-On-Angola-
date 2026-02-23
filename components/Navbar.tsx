
import React, { useState, useEffect } from 'react';
import { 
  Menu, X, LogOut, Languages, Sun, Moon, Download, ChevronRight, BarChart3, Sparkles, User as UserIcon, ShieldAlert, Database, Crown
} from 'lucide-react';
import { User, ViewType } from '../types';
import { TRANSLATIONS } from '../constants';
import Logo from './Logo';

interface NavbarProps {
  user: User | null;
  currentView: ViewType;
  onAuthClick: () => void;
  onLogout: () => void;
  onNavigate: (view: ViewType) => void;
  isDarkMode: boolean;
  toggleTheme: () => void;
  selectedLanguage: string;
  canInstall?: boolean;
  onInstall?: () => void;
  onOpenChat: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ user, currentView, onAuthClick, onLogout, onNavigate, isDarkMode, toggleTheme, selectedLanguage, canInstall, onInstall, onOpenChat }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMainMenuOpen, setIsMainMenuOpen] = useState(false);
  const [showUserDropdown, setShowUserDropdown] = useState(false);

  const t = TRANSLATIONS[selectedLanguage] || TRANSLATIONS.pt;

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 0);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNav = (view: ViewType) => {
    onNavigate(view);
    setIsMainMenuOpen(false);
    setShowUserDropdown(false);
  };

  return (
    <nav className={`fixed top-0 w-full z-[100] transition-all duration-500 px-4 md:px-12 py-3 flex items-center justify-between ${isScrolled || currentView !== 'home' ? (isDarkMode ? 'bg-[#0a0514]/95' : 'bg-white/95') + ' backdrop-blur-2xl shadow-2xl border-b border-white/5' : 'bg-transparent'}`}>
      <div className="flex items-center gap-8">
        <div className="flex items-center gap-4">
           {user && (
              <button 
                onClick={() => setIsMainMenuOpen(!isMainMenuOpen)}
                className={`p-2 rounded-xl transition-all ${isDarkMode ? 'hover:bg-white/10 text-white' : 'hover:bg-indigo-50 text-indigo-950'}`}
              >
                <Menu className="w-6 h-6" />
              </button>
           )}
           <div 
            onClick={() => handleNav('home')}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <Logo size="medium" />
          </div>
        </div>
      </div>

      <div className="flex items-center gap-4">
        {canInstall && (
          <button 
            onClick={onInstall}
            className="hidden md:flex items-center gap-2 bg-white/10 hover:bg-white/20 px-4 py-2 rounded-full border border-white/10 transition-all group"
          >
            <Download className="w-4 h-4 text-violet-400 group-hover:animate-bounce" />
            <span className="text-[10px] font-black uppercase text-white tracking-widest">Baixar App</span>
          </button>
        )}

        {user ? (
          <div className="relative">
            <button 
              className={`group flex items-center gap-3 p-1 rounded-full border-2 transition-all duration-500 ${isDarkMode ? 'bg-white/5 border-white/10 hover:border-violet-500 hover:shadow-[0_0_20px_rgba(124,58,237,0.4)] shadow-[0_0_10px_rgba(124,58,237,0.2)]' : 'bg-indigo-50 border-indigo-100 hover:border-violet-400'}`}
              onClick={() => setShowUserDropdown(!showUserDropdown)}
            >
              <div className="relative w-10 h-10 rounded-full overflow-hidden bg-violet-600 flex items-center justify-center border-2 border-white/10">
                {user.avatar ? (
                  <img src={user.avatar} className="w-full h-full object-cover" alt={user.name} />
                ) : (
                  <span className="text-white font-black text-sm uppercase">{user.name[0]}</span>
                )}
                {user.plan === 'premium' && (
                  <div className="absolute top-0 right-0 p-0.5 bg-amber-500 rounded-full shadow-lg">
                    <Crown className="w-2.5 h-2.5 text-white" />
                  </div>
                )}
              </div>
              <div className="hidden md:flex flex-col items-start pr-4">
                 <p className="text-[10px] font-black uppercase text-white tracking-tighter">{user.name.split(' ')[0]}</p>
                 <p className="text-[7px] text-violet-400 font-bold uppercase tracking-widest">{user.role === 'admin' ? 'Administradora' : (user.plan === 'premium' ? 'Membro VIP' : 'Membro Gratuito')}</p>
              </div>
            </button>

            {showUserDropdown && (
              <div className={`absolute right-0 mt-4 w-64 ${isDarkMode ? 'bg-[#0f0a1f] border-white/10' : 'bg-white border-indigo-100'} border rounded-[32px] overflow-hidden shadow-3xl z-[110] animate-in slide-in-from-top-2`}>
                <div className="p-6 border-b border-white/5 bg-gradient-to-br from-violet-600/20 to-transparent">
                   <div className="flex items-center gap-4">
                      <div className="relative w-12 h-12 rounded-2xl bg-violet-600 overflow-hidden shadow-xl">
                        {user.avatar ? <img src={user.avatar} className="w-full h-full object-cover" /> : <UserIcon className="w-full h-full p-3 text-white" />}
                        {user.plan === 'premium' && (
                          <div className="absolute top-0 right-0 p-1 bg-amber-500 rounded-bl-xl shadow-lg animate-pulse">
                            <Crown className="w-3 h-3 text-white" />
                          </div>
                        )}
                      </div>
                      <div>
                         <p className="text-sm font-black text-white uppercase tracking-tight">{user.name}</p>
                         <p className="text-[10px] text-violet-400 font-bold uppercase tracking-widest">{user.plan === 'premium' ? 'Acesso Ilimitado' : 'Acesso Limitado'}</p>
                      </div>
                   </div>
                </div>
                <div className="p-2">
                  <button onClick={() => { onOpenChat(); setShowUserDropdown(false); }} className="w-full text-left px-4 py-4 text-[10px] font-black uppercase text-indigo-400 hover:bg-indigo-500/10 rounded-2xl transition-all flex items-center gap-3">
                    <Sparkles className="w-4 h-4" /> Consultor Welvicha (IA)
                  </button>
                  {user.plan !== 'premium' && (
                    <button onClick={() => handleNav('subscription')} className="w-full text-left px-4 py-4 text-[10px] font-black uppercase text-amber-500 hover:bg-amber-500/10 rounded-2xl transition-all flex items-center gap-3">
                      <Crown className="w-4 h-4" /> Ser Premium (VIP)
                    </button>
                  )}
                  {user.role === 'admin' && (
                    <button onClick={() => handleNav('admin-dashboard')} className="w-full text-left px-4 py-4 text-[10px] font-black uppercase text-violet-400 hover:bg-violet-500/10 rounded-2xl transition-all flex items-center gap-3">
                      <ShieldAlert className="w-4 h-4" /> Gestão Master (DB)
                    </button>
                  )}
                  <button onClick={onLogout} className="w-full text-left px-4 py-4 text-[10px] font-black uppercase text-red-500 hover:bg-red-500/10 rounded-2xl transition-all flex items-center gap-3">
                    <LogOut className="w-4 h-4" /> Terminar Sessão
                  </button>
                </div>
              </div>
            )}
          </div>
        ) : (
          <button onClick={onAuthClick} className="bg-violet-600 hover:bg-violet-700 text-white px-8 py-2.5 rounded-full text-xs font-black uppercase tracking-widest transition-all">Aceder</button>
        )}
      </div>

      {isMainMenuOpen && (
        <div className="fixed inset-0 z-[200] flex">
          <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setIsMainMenuOpen(false)} />
          <div className={`relative w-80 max-w-[90vw] h-full ${isDarkMode ? 'bg-[#0a0514] border-r border-white/10' : 'bg-white border-r border-indigo-100'} animate-in slide-in-from-left duration-500 flex flex-col shadow-3xl`}>
             <div className="p-10 flex flex-col gap-6">
                <div className="flex items-center justify-between">
                  <Logo size="medium" />
                  <button onClick={() => setIsMainMenuOpen(false)} className="text-violet-500"><X className="w-6 h-6" /></button>
                </div>
                <h2 className={`text-xs font-black uppercase tracking-[0.4em] ${isDarkMode ? 'text-white/20' : 'text-indigo-950/20'}`}>Navegação Principal</h2>
             </div>

             <div className="flex-1 overflow-y-auto px-6 py-2 space-y-6">
                
                <div className="px-2">
                   <button onClick={() => { onOpenChat(); setIsMainMenuOpen(false); }} className="w-full flex items-center gap-4 p-5 rounded-3xl bg-indigo-600/10 text-indigo-400 hover:bg-indigo-600/20 transition-all border border-indigo-500/20">
                        <div className="p-3 bg-indigo-600 rounded-2xl text-white shadow-lg"><Sparkles className="w-5 h-5" /></div>
                        <div className="text-left">
                          <p className="text-sm font-black uppercase tracking-tight">IA Welvicha</p>
                          <p className="text-[9px] opacity-60 font-bold">Consultor Inteligente</p>
                        </div>
                   </button>
                </div>

                {user?.plan !== 'premium' && (
                  <div className="px-2">
                    <button onClick={() => handleNav('subscription')} className="w-full flex items-center gap-4 p-5 rounded-3xl bg-gradient-to-r from-amber-500 to-orange-600 text-white shadow-xl hover:scale-[1.02] transition-all">
                        <div className="p-3 bg-white/20 rounded-2xl"><Crown className="w-5 h-5" /></div>
                        <div className="text-left">
                          <p className="text-sm font-black uppercase tracking-tight">VIP Welvicha</p>
                          <p className="text-[9px] opacity-80 font-bold">Assinar via MCX ou Unitel</p>
                        </div>
                    </button>
                  </div>
                )}

                {user?.role === 'admin' && (
                  <div className="space-y-2">
                    <p className="px-4 text-[9px] font-black text-amber-500 uppercase tracking-[0.4em] mb-4">Acesso Restrito</p>
                    <button onClick={() => handleNav('admin-dashboard')} className={`w-full flex items-center gap-4 p-5 rounded-3xl ${isDarkMode ? 'bg-amber-500/5 text-amber-500 hover:bg-amber-500/10' : 'bg-amber-50 text-amber-950 border border-amber-200'}`}>
                        <div className="p-3 bg-amber-500 rounded-2xl text-white shadow-lg"><Database className="w-5 h-5" /></div>
                        <div className="text-left">
                          <p className="text-sm font-black uppercase tracking-tight">Gestão Master</p>
                          <p className="text-[9px] opacity-60 font-bold">Base de Dados & Assets</p>
                        </div>
                    </button>
                  </div>
                )}

                <div className="space-y-2">
                   <p className="px-4 text-[9px] font-black text-violet-500 uppercase tracking-[0.4em] mb-4">Insights de Audiência</p>
                   <button onClick={() => handleNav('stats')} className={`w-full flex items-center gap-4 p-5 rounded-3xl ${isDarkMode ? 'bg-white/5 text-white hover:bg-violet-600/20' : 'bg-indigo-50 text-indigo-950'}`}>
                      <div className="p-3 bg-violet-600/10 rounded-2xl text-violet-500"><BarChart3 className="w-5 h-5" /></div>
                      <div className="text-left">
                         <p className="text-sm font-black uppercase tracking-tight">{t.statistics}</p>
                         <p className="text-[9px] opacity-40 font-bold">Gráficos e Métricas Reais</p>
                      </div>
                   </button>
                </div>

                <div className="space-y-2">
                   <p className="px-4 text-[9px] font-black text-violet-500 uppercase tracking-[0.4em] mb-4">Exploração Cultural</p>
                   <button onClick={() => handleNav('actors')} className={`w-full flex items-center gap-4 p-5 rounded-3xl ${isDarkMode ? 'bg-white/5 text-white hover:bg-violet-600/20' : 'bg-indigo-50 text-indigo-950'}`}>
                      <div className="p-3 bg-violet-600/10 rounded-2xl text-violet-500"><Sparkles className="w-5 h-5" /></div>
                      <div className="text-left">
                         <p className="text-sm font-black uppercase tracking-tight">{t.actorTrivia}</p>
                         <p className="text-[9px] opacity-40 font-bold">Talento Nacional</p>
                      </div>
                   </button>
                </div>

                {canInstall && (
                  <div className="space-y-2 pt-4">
                     <p className="px-4 text-[9px] font-black text-blue-500 uppercase tracking-[0.4em] mb-4">App Nativa</p>
                     <button onClick={onInstall} className={`w-full flex items-center gap-4 p-5 rounded-3xl ${isDarkMode ? 'bg-blue-500/5 text-blue-400 hover:bg-blue-500/10' : 'bg-blue-50 text-blue-900'}`}>
                        <div className="p-3 bg-blue-600/10 rounded-2xl text-blue-500"><Download className="w-5 h-5" /></div>
                        <div className="text-left">
                           <p className="text-sm font-black uppercase tracking-tight">Instalar Welvicha</p>
                           <p className="text-[9px] opacity-40 font-bold">Adicionar ao Ecrã Inicial</p>
                        </div>
                     </button>
                  </div>
                )}
             </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
