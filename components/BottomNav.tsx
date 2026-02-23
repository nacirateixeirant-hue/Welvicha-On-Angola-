
import React from 'react';
import { Home, Search, Download, UserCircle } from 'lucide-react';
import { ViewType } from '../types';

interface BottomNavProps {
  currentView: ViewType;
  onNavigate: (view: ViewType) => void;
  isDarkMode: boolean;
}

const BottomNav: React.FC<BottomNavProps> = ({ currentView, onNavigate, isDarkMode }) => {
  const navItems: { id: ViewType; icon: React.ReactNode; label: string }[] = [
    { id: 'home', icon: <Home className="w-6 h-6" />, label: 'Início' },
    { id: 'search', icon: <Search className="w-6 h-6" />, label: 'Busca' },
    { id: 'downloads', icon: <Download className="w-6 h-6" />, label: 'Downloads' },
    { id: 'profile', icon: <UserCircle className="w-6 h-6" />, label: 'Perfil' },
  ];

  const activeStyles = isDarkMode ? 'text-white' : 'text-violet-600';
  const inactiveStyles = isDarkMode ? 'text-white/40' : 'text-gray-400';

  return (
    <div className={`md:hidden fixed bottom-0 left-0 right-0 z-[100] h-16 flex items-center justify-around border-t ${isDarkMode ? 'bg-black/95 border-white/5' : 'bg-white/95 border-gray-100'} backdrop-blur-xl px-2`}>
      {navItems.map((item) => (
        <button
          key={item.id}
          onClick={() => onNavigate(item.id)}
          className={`flex flex-col items-center justify-center gap-1 w-full h-full transition-all active:scale-90`}
        >
          <div className={`${currentView === item.id ? activeStyles : inactiveStyles} transition-colors`}>
            {item.icon}
          </div>
          <span className={`text-[9px] font-black uppercase tracking-tighter ${currentView === item.id ? activeStyles : inactiveStyles}`}>
            {item.label}
          </span>
        </button>
      ))}
    </div>
  );
};

export default BottomNav;
