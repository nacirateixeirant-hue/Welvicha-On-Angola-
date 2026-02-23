
import React, { useState, useRef, useEffect } from 'react';
import { MOCK_ACTORS } from '../constants';
import { Actor } from '../types';
import { Sparkles, Award, Info, X, ArrowLeft, Play, Volume2, VolumeX, Clapperboard, Heart, Users } from 'lucide-react';

interface ActorsTriviaScreenProps {
  onBack: () => void;
}

const ActorsTriviaScreen: React.FC<ActorsTriviaScreenProps> = ({ onBack }) => {
  const [selectedActor, setSelectedActor] = useState<Actor | null>(null);
  const [isMuted, setIsMuted] = useState(true);
  const [favoriteIds, setFavoriteIds] = useState<string[]>([]);
  const [filterMode, setFilterMode] = useState<'all' | 'favorites'>('all');
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const saved = localStorage.getItem('welvicha_favorite_actors');
    if (saved) {
      setFavoriteIds(JSON.parse(saved));
    }
  }, []);

  const toggleFavorite = (e: React.MouseEvent, actorId: string) => {
    e.stopPropagation();
    const newFavorites = favoriteIds.includes(actorId)
      ? favoriteIds.filter(id => id !== actorId)
      : [...favoriteIds, actorId];
    
    setFavoriteIds(newFavorites);
    localStorage.setItem('welvicha_favorite_actors', JSON.stringify(newFavorites));
  };

  const handleActorSelect = (actor: Actor) => {
    setSelectedActor(actor);
  };

  const displayedActors = filterMode === 'all' 
    ? MOCK_ACTORS 
    : MOCK_ACTORS.filter(actor => favoriteIds.includes(actor.id));

  return (
    <div className="min-h-screen pt-32 pb-20 px-4 md:px-12 animate-in fade-in duration-700">
      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Top Header & Navigation */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
          <div className="space-y-4">
            <button 
              onClick={onBack} 
              className="flex items-center gap-2 text-indigo-300/40 hover:text-white group bg-white/5 px-4 py-2 rounded-full border border-white/5 transition-all w-fit"
            >
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
              <span className="text-[10px] font-black uppercase tracking-widest">Voltar</span>
            </button>
            <h1 className="text-4xl md:text-6xl font-black text-white uppercase tracking-tighter">
              Talento <span className="text-violet-500">Nacional</span>
            </h1>
          </div>

          {/* Filter Toggles */}
          <div className="flex bg-white/5 p-1 rounded-2xl border border-white/5">
            <button 
              onClick={() => setFilterMode('all')}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${filterMode === 'all' ? 'bg-violet-600 text-white shadow-lg' : 'text-white/40 hover:text-white'}`}
            >
              <Users className="w-4 h-4" /> Todos
            </button>
            <button 
              onClick={() => setFilterMode('favorites')}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${filterMode === 'favorites' ? 'bg-red-600 text-white shadow-lg' : 'text-white/40 hover:text-white'}`}
            >
              <Heart className={`w-4 h-4 ${filterMode === 'favorites' ? 'fill-current' : ''}`} /> Favoritos ({favoriteIds.length})
            </button>
          </div>
        </div>

        {displayedActors.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {displayedActors.map((actor) => {
              const isFav = favoriteIds.includes(actor.id);
              return (
                <div 
                  key={actor.id}
                  onClick={() => handleActorSelect(actor)}
                  className="group relative h-[450px] rounded-2xl overflow-hidden cursor-pointer bg-[#1a1436]/40 backdrop-blur-sm border border-white/5 shadow-2xl transition-all hover:scale-[1.02] hover:border-violet-500/50"
                >
                  <img 
                    src={actor.photo} 
                    alt={actor.name}
                    className="w-full h-full object-cover brightness-75 group-hover:brightness-50 transition-all duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0514] via-transparent to-transparent" />
                  
                  {/* Favorite Button */}
                  <button 
                    onClick={(e) => toggleFavorite(e, actor.id)}
                    className={`absolute top-4 left-4 z-40 p-3 rounded-full backdrop-blur-md border transition-all duration-300 ${isFav ? 'bg-red-600 border-red-400 text-white' : 'bg-black/20 border-white/10 text-white/40 hover:bg-white/10 hover:text-white'}`}
                  >
                    <Heart className={`w-4 h-4 ${isFav ? 'fill-current' : ''}`} />
                  </button>

                  <div className="absolute top-4 right-4">
                    <div className="p-2 bg-violet-600 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity">
                      <Play className="w-4 h-4 text-white fill-current" />
                    </div>
                  </div>

                  <div className="absolute bottom-0 left-0 w-full p-6">
                    <div className="flex items-center gap-2 mb-1">
                       <div className="w-2 h-2 rounded-full bg-violet-500 animate-pulse" />
                       <p className="text-[10px] text-violet-400 font-bold uppercase tracking-widest">Estrela de Angola</p>
                    </div>
                    <h3 className="text-2xl font-black text-white uppercase tracking-tight">{actor.name}</h3>
                    <p className="text-xs text-indigo-200/60 font-medium truncate">Melhor obra: {actor.notableWork}</p>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="py-20 text-center space-y-6 bg-white/5 rounded-[40px] border border-dashed border-white/10">
            <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mx-auto">
              <Heart className="w-10 h-10 text-white/10" />
            </div>
            <div className="space-y-2">
              <p className="text-white font-black uppercase text-sm">Nenhum favorito ainda</p>
              <p className="text-white/20 text-xs font-bold max-w-xs mx-auto uppercase tracking-widest leading-relaxed">Clique no coração das suas estrelas favoritas para as ver aqui.</p>
              <button 
                onClick={() => setFilterMode('all')}
                className="mt-4 text-violet-500 text-[10px] font-black uppercase tracking-widest hover:text-white transition-colors"
              >
                Ver todos os atores
              </button>
            </div>
          </div>
        )}
      </div>

      {selectedActor && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center p-4 bg-black/95 backdrop-blur-xl animate-in fade-in duration-300">
           <div className="relative w-full max-w-5xl bg-[#0c051a] rounded-[40px] overflow-hidden shadow-[0_0_80px_rgba(124,58,237,0.15)] border border-white/10 flex flex-col md:flex-row h-full max-h-[85vh]">
              <button 
                onClick={() => setSelectedActor(null)}
                className="absolute top-6 right-6 z-50 p-3 bg-black/50 hover:bg-red-600 rounded-full transition text-white shadow-lg active:scale-90"
              >
                <X className="w-6 h-6" />
              </button>
              
              {/* LADO VISUAL (FOTO OU VÍDEO MP4) */}
              <div className="w-full md:w-1/2 relative bg-black flex flex-col items-center justify-center overflow-hidden">
                 {selectedActor.videoUrl && (
                   <video 
                    ref={videoRef}
                    src={selectedActor.videoUrl} 
                    autoPlay 
                    loop 
                    muted={isMuted}
                    playsInline
                    className="absolute inset-0 w-full h-full object-cover brightness-75"
                   />
                 )}
                 <div className="absolute inset-0 bg-gradient-to-t from-[#0c051a] via-transparent to-transparent" />
                 
                 <div className="relative z-10 p-8 text-center space-y-4">
                    <button 
                      onClick={() => setIsMuted(!isMuted)}
                      className="p-4 bg-white/10 backdrop-blur-md rounded-full border border-white/20 text-white hover:bg-white/20 transition-all"
                    >
                      {isMuted ? <VolumeX className="w-6 h-6" /> : <Volume2 className="w-6 h-6" />}
                    </button>
                    <p className="text-[10px] font-black uppercase text-white/40 tracking-[0.4em]">Performance Reel (MP4)</p>
                 </div>
              </div>

              {/* LADO INFO / CURIOSIDADES */}
              <div className="w-full md:w-1/2 p-10 md:p-16 flex flex-col justify-center overflow-y-auto no-scrollbar">
                 <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 bg-violet-600/20 rounded-xl">
                      <Clapperboard className="text-violet-500 w-6 h-6" />
                    </div>
                    <span className="text-xs font-bold text-violet-400 uppercase tracking-widest">Perfil de Estrela</span>
                 </div>
                 
                 <div className="flex items-center gap-4 mb-8">
                   <h2 className="text-4xl md:text-5xl font-black text-white uppercase tracking-tighter">{selectedActor.name}</h2>
                   <button 
                    onClick={(e) => toggleFavorite(e, selectedActor.id)}
                    className={`p-4 rounded-2xl transition-all ${favoriteIds.includes(selectedActor.id) ? 'bg-red-600 text-white shadow-[0_0_20px_rgba(220,38,38,0.4)]' : 'bg-white/5 text-white/20'}`}
                   >
                     <Heart className={`w-6 h-6 ${favoriteIds.includes(selectedActor.id) ? 'fill-current' : ''}`} />
                   </button>
                 </div>
                 
                 <div className="space-y-6 mb-12">
                    <h4 className="text-[10px] font-black uppercase text-indigo-300/40 tracking-[0.3em]">Sabia que...?</h4>
                    <div className="space-y-5">
                      {selectedActor.trivia.map((fact, idx) => (
                        <div key={idx} className="flex gap-4 group/item">
                           <div className="mt-1.5 min-w-[8px] h-[8px] rounded-full bg-violet-600 shadow-[0_0_12px_rgba(124,58,237,0.6)] group-hover/item:scale-150 transition-transform" />
                           <p className="text-indigo-100/80 text-base leading-relaxed font-medium">{fact}</p>
                        </div>
                      ))}
                    </div>
                 </div>
                 
                 <div className="mt-auto pt-10 border-t border-white/5 flex items-center justify-between">
                    <div className="space-y-1">
                       <p className="text-[9px] font-black text-white/20 uppercase tracking-widest">Obra de Referência</p>
                       <p className="text-sm font-black text-violet-400 uppercase tracking-tight italic">{selectedActor.notableWork}</p>
                    </div>
                    <div className="flex items-center gap-2 px-4 py-2 bg-white/5 rounded-full border border-white/5">
                       <Sparkles className="w-3 h-3 text-amber-500" />
                       <span className="text-[8px] font-black text-white uppercase tracking-widest">Votado pelo Público</span>
                    </div>
                 </div>
              </div>
           </div>
        </div>
      )}
    </div>
  );
};

export default ActorsTriviaScreen;
