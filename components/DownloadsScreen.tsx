
import React, { useState, useEffect } from 'react';
import { Download, Trash2, Play, ArrowLeft, HardDrive, AlertCircle, CheckCircle2 } from 'lucide-react';
import { DownloadItem } from '../types';

interface DownloadsScreenProps {
  onBack: () => void;
  onPlay: (item: any) => void;
}

const DownloadsScreen: React.FC<DownloadsScreenProps> = ({ onBack, onPlay }) => {
  const [downloads, setDownloads] = useState<DownloadItem[]>([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('welvicha_downloads') || '[]');
    setDownloads(saved);
  }, []);

  const removeDownload = (id: string) => {
    const updated = downloads.filter(d => d.id !== id);
    setDownloads(updated);
    localStorage.setItem('welvicha_downloads', JSON.stringify(updated));
  };

  return (
    <div className="min-h-screen pt-32 pb-20 px-4 md:px-12 bg-[#0a0514]">
      <div className="max-w-4xl mx-auto space-y-10">
        <button onClick={onBack} className="flex items-center gap-2 text-white/40 hover:text-white mb-6 group">
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          <span className="text-[10px] font-black uppercase tracking-widest">Voltar</span>
        </button>

        <div className="flex items-center justify-between border-b border-white/5 pb-8">
           <div className="space-y-1">
             <h1 className="text-3xl md:text-5xl font-black text-white uppercase tracking-tighter">Os Meus <span className="text-violet-500">Downloads</span></h1>
             <p className="text-indigo-200/40 text-[10px] font-black uppercase tracking-widest">Cinema Offline • Sem gastar dados</p>
           </div>
           <div className="flex items-center gap-3 bg-white/5 px-6 py-3 rounded-2xl border border-white/10">
              <HardDrive className="w-4 h-4 text-violet-500" />
              <div className="text-left">
                <p className="text-[8px] font-black text-white/30 uppercase">Espaço Livre</p>
                <p className="text-sm font-black text-white">45.2 GB</p>
              </div>
           </div>
        </div>

        {downloads.length === 0 ? (
          <div className="py-20 text-center space-y-6">
            <div className="w-24 h-24 bg-white/5 rounded-full flex items-center justify-center mx-auto">
              <Download className="w-10 h-10 text-white/10" />
            </div>
            <div className="space-y-2">
              <p className="text-white font-black uppercase text-sm">Nenhum filme baixado</p>
              <p className="text-white/20 text-xs font-bold max-w-xs mx-auto">Baixe os seus filmes favoritos enquanto tiver Wi-Fi para ver mais tarde sem internet.</p>
            </div>
          </div>
        ) : (
          <div className="grid gap-4">
            {downloads.map((item) => (
              <div key={item.id} className="bg-white/5 border border-white/5 p-4 rounded-3xl flex items-center gap-6 group hover:border-violet-500/30 transition-all">
                <div className="relative w-32 h-20 shrink-0 rounded-xl overflow-hidden shadow-xl">
                  <img src={item.thumbnail} className="w-full h-full object-cover" />
                  {item.status === 'completed' && (
                    <div className="absolute top-2 right-2 bg-green-500 p-1 rounded-full shadow-lg">
                      <CheckCircle2 className="w-3 h-3 text-white" />
                    </div>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-white font-black uppercase text-sm truncate tracking-tight">{item.title}</h3>
                  <div className="flex items-center gap-4 mt-1">
                    <p className="text-[10px] text-white/30 font-bold uppercase">{item.fileSize}</p>
                    <p className="text-[10px] text-violet-400 font-bold uppercase tracking-widest">{item.status === 'completed' ? 'Pronto para ver' : 'A baixar...'}</p>
                  </div>
                  {item.status === 'downloading' && (
                    <div className="mt-2 h-1 w-32 bg-white/10 rounded-full overflow-hidden">
                      <div className="h-full bg-violet-600 animate-pulse" style={{ width: `${item.progress}%` }} />
                    </div>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <button 
                    onClick={() => onPlay(item)}
                    className="p-4 bg-violet-600 rounded-2xl text-white hover:scale-105 transition-all shadow-lg shadow-violet-900/20"
                  >
                    <Play className="w-5 h-5 fill-current" />
                  </button>
                  <button 
                    onClick={() => removeDownload(item.id)}
                    className="p-4 bg-white/5 rounded-2xl text-red-500 hover:bg-red-500 hover:text-white transition-all"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="p-6 bg-amber-500/5 border border-amber-500/20 rounded-3xl flex items-start gap-4">
           <AlertCircle className="w-5 h-5 text-amber-500 shrink-0" />
           <p className="text-[10px] text-white/40 leading-relaxed uppercase font-black">Nota: Os downloads permanecem disponíveis no seu dispositivo por 30 dias. Conteúdo Premium requer subscrição ativa.</p>
        </div>
      </div>
    </div>
  );
};

export default DownloadsScreen;
