
import React, { useState, useEffect, useRef } from 'react';
import { 
  ShieldCheck, Film, Users, Database, Plus, Settings, Eye, Download, 
  MoreVertical, ArrowLeft, X, Save, Sparkles, Globe, Loader2, RefreshCw, Layers, Zap, Tv, PlayCircle, Upload, Image as ImageIcon,
  HardDrive, Activity, Server, Cpu, Network
} from 'lucide-react';
import { MOCK_CONTENT, ADMIN_CONFIG } from '../constants';
import { MediaItem } from '../types';
import { discoverWebContent, analyzePosterImage } from '../services/geminiService';
import Logo from './Logo';

interface AdminDashboardProps {
  onBack: () => void;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ onBack }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isCrawling, setIsCrawling] = useState(false);
  const [crawlQuery, setCrawlQuery] = useState('');
  const [crawlResults, setCrawlResults] = useState<any[]>([]);
  const [contentList, setContentList] = useState<MediaItem[]>([]);
  
  // Storage Stats (5 Terabits Infrastructure)
  const TOTAL_CAPACITY_TB = 5.0; // 5 Terabits
  const [usedCapacity, setUsedCapacity] = useState(1.84);
  
  // States para o novo Upload Universal de Imagem
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const custom = JSON.parse(localStorage.getItem('welvicha_custom_content') || '[]');
    setContentList([...MOCK_CONTENT, ...custom]);
  }, []);

  const handleDiscovery = async (query: string) => {
    setIsCrawling(true);
    const data = await discoverWebContent(query);
    setCrawlResults(data);
    setIsCrawling(false);
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async (event) => {
      const base64 = event.target?.result as string;
      setIsAnalyzing(true);
      const metadata = await analyzePosterImage(base64, file.type);
      if (metadata) {
        const resultItem = {
          ...metadata,
          posterUrl: base64,
          sourcePlatform: `Upload Local`
        };
        setCrawlResults(prev => [resultItem, ...prev]);
      }
      setIsAnalyzing(false);
    };
    reader.readAsDataURL(file);
  };

  const handleImport = (item: any) => {
    const id = `web-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`;
    const importedItem: MediaItem = {
      id,
      title: item.title,
      description: item.description,
      year: item.year,
      category: item.category as any,
      type: item.type as any,
      thumbnail: item.posterUrl,
      heroImage: item.posterUrl,
      duration: 'Pendente',
      rating: '12+',
      isNew: true,
      trailerUrl: item.videoUrl || undefined
    };
    
    const custom = JSON.parse(localStorage.getItem('welvicha_custom_content') || '[]');
    const updatedCustom = [importedItem, ...custom];
    localStorage.setItem('welvicha_custom_content', JSON.stringify(updatedCustom));
    setContentList([...MOCK_CONTENT, ...updatedCustom]);
    window.dispatchEvent(new CustomEvent('content_updated'));
    setCrawlResults(prev => prev.filter(r => r.title !== item.title));
  };

  const filteredContent = contentList.filter(m => 
    m.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen pt-32 pb-20 px-4 md:px-12 bg-[#05020a] animate-in fade-in duration-700">
      <div className="max-w-7xl mx-auto space-y-12">
        <button onClick={onBack} className="flex items-center gap-2 text-indigo-300/40 hover:text-white mb-8 group bg-white/5 px-4 py-2 rounded-full border border-white/5 transition-all w-fit">
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          <span className="text-[10px] font-black uppercase tracking-widest">Painel Anterior</span>
        </button>

        {/* HEADER & INFRASTRUCTURE MONITOR */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
           <div className="lg:col-span-4 space-y-6">
              <div className="flex items-center gap-4">
                 <div className="p-4 bg-violet-600 rounded-[24px] shadow-[0_0_40px_rgba(124,58,237,0.4)]">
                    <ShieldCheck className="text-white w-10 h-10" />
                 </div>
                 <div>
                    <h1 className="text-3xl font-black text-white uppercase tracking-tighter">Master <span className="text-violet-500">NOC</span></h1>
                    <p className="text-indigo-200/40 font-black uppercase tracking-[0.2em] text-[9px] mt-1">Sincronização 5.0 Tb Ativa</p>
                 </div>
              </div>

              {/* 5 TERABIT STORAGE CARD */}
              <div className="bg-[#120d26] border border-violet-500/20 rounded-[40px] p-8 space-y-8 relative overflow-hidden group shadow-2xl">
                 <div className="absolute -right-10 -top-10 opacity-[0.05] group-hover:opacity-[0.1] transition-opacity">
                    <Database className="w-48 h-48" />
                 </div>
                 
                 <div className="flex justify-between items-center">
                    <div className="flex items-center gap-2">
                       <HardDrive className="w-5 h-5 text-violet-500" />
                       <span className="text-[10px] font-black text-white uppercase tracking-widest">Base de Dados (5Tb)</span>
                    </div>
                    <div className="px-3 py-1 bg-green-500/10 border border-green-500/30 rounded-full">
                       <span className="text-[8px] font-black text-green-500 uppercase">Online</span>
                    </div>
                 </div>

                 <div className="space-y-4">
                    <div className="flex justify-between items-end">
                       <div>
                          <p className="text-4xl font-black text-white tracking-tighter">{usedCapacity.toFixed(2)} <span className="text-sm text-violet-400">Tb</span></p>
                          <p className="text-[9px] font-bold text-white/30 uppercase tracking-widest">Uso de Cluster Atual</p>
                       </div>
                       <div className="text-right">
                          <p className="text-lg font-black text-white/60">{TOTAL_CAPACITY_TB.toFixed(1)} Tb</p>
                          <p className="text-[9px] font-bold text-white/30 uppercase tracking-widest">Capacidade Total</p>
                       </div>
                    </div>
                    <div className="h-3 w-full bg-white/5 rounded-full overflow-hidden p-0.5">
                       <div 
                        className="h-full bg-gradient-to-r from-violet-600 to-indigo-500 rounded-full transition-all duration-1000 shadow-[0_0_20px_rgba(124,58,237,0.5)]" 
                        style={{ width: `${(usedCapacity/TOTAL_CAPACITY_TB) * 100}%` }}
                       />
                    </div>
                 </div>

                 <div className="grid grid-cols-2 gap-4 pt-4">
                    <div className="bg-white/5 p-4 rounded-3xl border border-white/5">
                       <Activity className="w-4 h-4 text-violet-400 mb-2" />
                       <p className="text-[8px] font-black text-white/30 uppercase mb-1">Taxa de Bits</p>
                       <p className="text-sm font-black text-white">4.2 Gbps</p>
                    </div>
                    <div className="bg-white/5 p-4 rounded-3xl border border-white/5">
                       <Layers className="w-4 h-4 text-violet-400 mb-2" />
                       <p className="text-[8px] font-black text-white/30 uppercase mb-1">Indexação</p>
                       <p className="text-sm font-black text-white">99.8%</p>
                    </div>
                 </div>
              </div>
           </div>

           {/* SERVER NODES LISTING */}
           <div className="lg:col-span-8 bg-[#0c051a] border border-white/5 rounded-[48px] p-8 md:p-12 shadow-3xl flex flex-col justify-between">
              <div className="flex items-center justify-between mb-10">
                 <div className="flex items-center gap-4">
                    <Server className="w-6 h-6 text-violet-500" />
                    <h3 className="text-xl font-black text-white uppercase tracking-tight">Clusters Distribuídos (Angola Core)</h3>
                 </div>
                 <div className="flex items-center gap-2 px-4 py-2 bg-violet-600/10 rounded-full border border-violet-500/20">
                    <Network className="w-4 h-4 text-violet-500" />
                    <span className="text-[10px] font-black text-white uppercase tracking-widest">Rede Mesh Ativa</span>
                 </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                 {[
                   { name: 'Cluster Luanda-01', cap: '2.5 Tb', status: 'Optimal', load: 65, icon: <Cpu /> },
                   { name: 'Cluster Benguela-01', cap: '1.5 Tb', status: 'Optimal', load: 42, icon: <Network /> },
                   { name: 'Cluster Huambo-01', cap: '1.0 Tb', status: 'Syncing', load: 12, icon: <Server /> },
                 ].map((node, i) => (
                   <div key={i} className="p-6 bg-white/5 rounded-[32px] border border-white/5 hover:border-violet-500/30 transition-all group">
                      <div className="flex justify-between items-start mb-6">
                         <div className="p-3 bg-violet-600/10 rounded-2xl text-violet-500 group-hover:bg-violet-600 group-hover:text-white transition-all">
                            {node.icon}
                         </div>
                         <span className={`text-[8px] font-black uppercase tracking-widest px-2 py-1 rounded-md ${node.status === 'Optimal' ? 'bg-green-500/20 text-green-400' : 'bg-amber-500/20 text-amber-400'}`}>
                            {node.status}
                         </span>
                      </div>
                      <h4 className="text-white font-black uppercase text-xs tracking-tight mb-1">{node.name}</h4>
                      <p className="text-indigo-300/40 text-[9px] font-bold uppercase mb-4">Capacidade: {node.cap}</p>
                      <div className="space-y-2">
                         <div className="flex justify-between text-[8px] font-black uppercase text-white/30">
                            <span>Ocupação</span>
                            <span>{node.load}%</span>
                         </div>
                         <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                            <div className="h-full bg-violet-600/60" style={{ width: `${node.load}%` }} />
                         </div>
                      </div>
                   </div>
                 ))}
              </div>

              <div className="mt-10 pt-8 border-t border-white/5 flex flex-wrap gap-4 items-center justify-between">
                 <p className="text-[9px] font-black text-white/20 uppercase tracking-[0.3em]">Hardware Certificado EMIS/Welvicha Inc.</p>
                 <div className="flex items-center gap-4">
                    <button className="flex items-center gap-2 text-[9px] font-black text-violet-400 uppercase tracking-widest hover:text-white transition-all">
                       <RefreshCw className="w-3 h-3" /> Reiniciar Clusters
                    </button>
                    <button className="flex items-center gap-2 text-[9px] font-black text-red-400 uppercase tracking-widest hover:text-white transition-all">
                       <Settings className="w-3 h-3" /> Manutenção de Emergência
                    </button>
                 </div>
              </div>
           </div>
        </div>

        {/* SEARCH & DISCOVERY MODULOS */}
        <div className="space-y-8">
           <div className="relative group">
              <Logo size="small" showText={false} className="absolute left-6 top-1/2 -translate-y-1/2" />
              <input 
               type="text" 
               placeholder="Pesquisar ativos na infraestrutura Welvicha..." 
               value={crawlQuery}
               onChange={(e) => setCrawlQuery(e.target.value)}
               onKeyDown={(e) => e.key === 'Enter' && handleDiscovery(crawlQuery)}
               className="w-full bg-white/5 border border-white/10 rounded-3xl py-6 pl-16 pr-6 text-sm text-white outline-none focus:border-violet-500 transition-all shadow-inner"
              />
              {isCrawling && <Loader2 className="absolute right-6 top-1/2 -translate-y-1/2 w-5 h-5 text-violet-500 animate-spin" />}
           </div>

           <div className="flex flex-wrap gap-4">
              <input type="file" ref={fileInputRef} hidden accept="image/*" onChange={handleImageUpload} />
              <button 
                onClick={() => fileInputRef.current?.click()}
                disabled={isAnalyzing}
                className="bg-white/10 hover:bg-white text-white hover:text-black px-8 py-4 rounded-3xl transition-all flex items-center gap-3 border border-white/10 shadow-xl group"
              >
                {isAnalyzing ? <Loader2 className="w-5 h-5 animate-spin" /> : <Upload className="w-5 h-5 group-hover:scale-110 transition-transform" />}
                <span className="text-[10px] font-black uppercase tracking-widest">Ingestão de Ativos (5Tb Stack)</span>
              </button>
           </div>
        </div>

        {/* RESULTS & CONTENT LIST */}
        <div className="bg-[#120d26]/40 border border-white/5 rounded-[48px] overflow-hidden backdrop-blur-3xl shadow-3xl">
           <div className="p-10 border-b border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
              <div>
                <h2 className="text-3xl font-black text-white uppercase tracking-tighter italic">Acervo Certificado</h2>
                <p className="text-white/20 text-[9px] font-black mt-1 tracking-widest uppercase italic">{contentList.length} Entidades Mapeadas no Storage</p>
              </div>
              <div className="relative w-full md:w-80">
                <Settings className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20" />
                <input type="text" placeholder="Localizar Bitstream..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-14 pr-6 text-xs text-white outline-none focus:border-violet-500 transition-all" />
              </div>
           </div>
           
           <div className="overflow-x-auto">
              <table className="w-full text-left">
                 <thead>
                    <tr className="bg-white/5 border-b border-white/5">
                       <th className="px-10 py-6 text-[9px] font-black uppercase tracking-[0.4em] text-indigo-300/30 italic">Ativo Digital</th>
                       <th className="px-10 py-6 text-[9px] font-black uppercase tracking-[0.4em] text-indigo-300/30 italic">Cluster</th>
                       <th className="px-10 py-6 text-[9px] font-black uppercase tracking-[0.4em] text-indigo-300/30 italic">Bitrate</th>
                       <th className="px-10 py-6 text-[9px] font-black uppercase tracking-[0.4em] text-indigo-300/30 text-center italic">Gestão</th>
                    </tr>
                 </thead>
                 <tbody>
                    {filteredContent.map(m => (
                       <tr key={m.id} className="border-b border-white/5 hover:bg-violet-600/5 transition-colors group">
                          <td className="px-10 py-8">
                             <div className="flex items-center gap-6">
                                <img src={m.thumbnail} className="w-16 h-24 object-cover rounded-2xl border border-white/10 shadow-xl group-hover:scale-105 transition-transform" />
                                <div>
                                   <p className="text-white font-black uppercase text-base tracking-tight">{m.title}</p>
                                   <p className="text-[9px] text-indigo-300/40 font-black uppercase tracking-widest mt-1 italic">UID: {m.id}</p>
                                </div>
                             </div>
                          </td>
                          <td className="px-10 py-8">
                             <span className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-[9px] font-black uppercase tracking-widest text-indigo-200/60">LD-CORE-A1</span>
                          </td>
                          <td className="px-10 py-8">
                             <div className="flex items-center gap-2">
                                <Activity className="w-3 h-3 text-violet-400" />
                                <p className="text-white/60 font-black text-[10px] uppercase tracking-widest">45 Mbps</p>
                             </div>
                          </td>
                          <td className="px-10 py-8 text-center">
                             <button className="p-4 text-white/10 hover:text-white hover:bg-white/5 rounded-2xl transition-all"><Layers className="w-5 h-5" /></button>
                          </td>
                       </tr>
                    ))}
                 </tbody>
              </table>
           </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
