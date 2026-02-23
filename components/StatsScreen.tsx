
import React from 'react';
import { Eye, ThumbsUp, ThumbsDown, Download, TrendingUp, Activity, Star, ArrowLeft } from 'lucide-react';

interface StatsScreenProps {
  onBack: () => void;
}

const StatsScreen: React.FC<StatsScreenProps> = ({ onBack }) => {
  // Dados Simulados para os Gráficos
  const mostViewed = [
    { title: 'Ar Condicionado', views: 1250, color: 'from-violet-600 to-indigo-600' },
    { title: 'Njinga: Rainha', views: 980, color: 'from-blue-600 to-cyan-500' },
    { title: 'Windeck', views: 850, color: 'from-emerald-500 to-teal-400' },
    { title: 'O Herói', views: 720, color: 'from-orange-500 to-red-500' },
  ];

  const popularity = [
    { title: 'Njinga: Rainha', likes: 98, dislikes: 2 },
    { title: 'Ar Condicionado', likes: 85, dislikes: 15 },
    { title: 'Windeck', likes: 70, dislikes: 30 },
    { title: 'O Herói', likes: 92, dislikes: 8 },
  ];

  const downloads = [
    { label: 'JAN', value: 45 },
    { label: 'FEV', value: 80 },
    { label: 'MAR', value: 65 },
    { label: 'ABR', value: 120 },
    { label: 'MAI', value: 95 },
    { label: 'JUN', value: 150 },
  ];

  const maxViews = Math.max(...mostViewed.map(v => v.views));

  return (
    <div className="min-h-screen pt-32 pb-20 px-4 md:px-12 bg-[#0a0514]">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Botão Voltar */}
        <button 
          onClick={onBack} 
          className="flex items-center gap-2 text-indigo-300/40 hover:text-white mb-8 group bg-white/5 px-4 py-2 rounded-full border border-white/5 transition-all w-fit"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          <span className="text-[10px] font-black uppercase tracking-widest">Voltar</span>
        </button>

        {/* Header de Analytics */}
        <div className="flex flex-col md:flex-row justify-between items-end gap-6 border-b border-white/5 pb-10">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Activity className="w-4 h-4 text-violet-500" />
              <span className="text-[10px] font-black text-violet-400 uppercase tracking-widest">Dashboard de Desempenho</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-modern font-black text-white uppercase tracking-tighter">
              Estatísticas <span className="text-violet-500">Welvicha</span>
            </h1>
          </div>
          <div className="flex gap-4">
             <div className="px-6 py-4 bg-white/5 rounded-3xl border border-white/10">
                <p className="text-[8px] font-black text-white/30 uppercase mb-1">Total de Espectadores</p>
                <p className="text-2xl font-black text-white">4.2M <span className="text-green-500 text-xs">↑ 12%</span></p>
             </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Gráfico: Obras Mais Vistas */}
          <div className="bg-white/5 border border-white/5 rounded-[48px] p-8 md:p-12 shadow-3xl">
            <div className="flex items-center gap-3 mb-10">
              <Eye className="text-violet-500 w-6 h-6" />
              <h2 className="text-xl font-black text-white uppercase tracking-tight">Obras Mais Vistas</h2>
            </div>
            <div className="space-y-8">
              {mostViewed.map((item, idx) => (
                <div key={idx} className="space-y-2">
                  <div className="flex justify-between items-end">
                    <span className="text-xs font-black text-white/60 uppercase">{item.title}</span>
                    <span className="text-xs font-black text-white">{item.views}k visualizações</span>
                  </div>
                  <div className="h-4 w-full bg-white/5 rounded-full overflow-hidden p-0.5 border border-white/5">
                    <div 
                      className={`h-full bg-gradient-to-r ${item.color} rounded-full transition-all duration-1000 shadow-[0_0_15px_rgba(124,58,237,0.3)]`} 
                      style={{ width: `${(item.views / maxViews) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Gráfico: Popularidade (Likes vs Dislikes) */}
          <div className="bg-white/5 border border-white/5 rounded-[48px] p-8 md:p-12 shadow-3xl">
             <div className="flex items-center gap-3 mb-10">
              <Star className="text-yellow-500 w-6 h-6" />
              <h2 className="text-xl font-black text-white uppercase tracking-tight">Índice de Reação</h2>
            </div>
            <div className="space-y-8">
              {popularity.map((item, idx) => (
                <div key={idx} className="space-y-3">
                  <span className="text-xs font-black text-white/60 uppercase">{item.title}</span>
                  <div className="flex items-center gap-4">
                     <div className="flex-1 h-3 bg-white/5 rounded-full flex overflow-hidden">
                        <div className="bg-green-500 h-full" style={{ width: `${item.likes}%` }} />
                        <div className="bg-red-600 h-full" style={{ width: `${item.dislikes}%` }} />
                     </div>
                     <div className="flex gap-4 min-w-[80px]">
                        <span className="text-[10px] font-black text-green-400">{item.likes}%</span>
                        <span className="text-[10px] font-black text-red-500">{item.dislikes}%</span>
                     </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-10 flex gap-6 text-[9px] font-black uppercase text-white/20 tracking-widest">
               <div className="flex items-center gap-2"><div className="w-2 h-2 bg-green-500 rounded-full" /> Gostaram</div>
               <div className="flex items-center gap-2"><div className="w-2 h-2 bg-red-600 rounded-full" /> Não Gostaram</div>
            </div>
          </div>

          {/* Gráfico: Histórico de Downloads (Barras Verticais) */}
          <div className="lg:col-span-2 bg-white/5 border border-white/5 rounded-[48px] p-8 md:p-12 shadow-3xl">
            <div className="flex items-center gap-3 mb-12">
              <Download className="text-blue-500 w-6 h-6" />
              <h2 className="text-xl font-black text-white uppercase tracking-tight">Crescimento de Consumo Offline (Downloads)</h2>
            </div>
            <div className="flex items-end justify-between h-64 gap-2 md:gap-4 px-4 border-b border-white/5">
              {downloads.map((d, idx) => (
                <div key={idx} className="flex-1 flex flex-col items-center gap-4 group">
                  <div className="relative w-full flex justify-center">
                    <div 
                      className="w-full max-w-[40px] bg-gradient-to-t from-blue-900 via-blue-600 to-blue-400 rounded-t-xl transition-all duration-700 hover:brightness-125"
                      style={{ height: `${(d.value / 150) * 100}%` }}
                    />
                    <div className="absolute -top-8 opacity-0 group-hover:opacity-100 transition-opacity text-[10px] font-black text-white bg-blue-600 px-2 py-0.5 rounded">
                      {d.value}k
                    </div>
                  </div>
                  <span className="text-[10px] font-black text-white/20 uppercase tracking-widest mb-4">{d.label}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

        <div className="text-center py-10 opacity-10 text-[10px] font-black uppercase tracking-[0.5em]">
          Welvicha Data Engine • Luanda • 2024
        </div>
      </div>
    </div>
  );
};

export default StatsScreen;
