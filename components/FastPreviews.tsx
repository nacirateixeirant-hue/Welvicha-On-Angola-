
import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, Heart, MessageSquare, Share2, Plus, ArrowLeft } from 'lucide-react';
import { MediaItem } from '../types';
import { MOCK_CONTENT } from '../constants';

interface FastPreviewsProps {
  onBack: () => void;
  onPlayFull: (movie: MediaItem) => void;
}

const FastPreviews: React.FC<FastPreviewsProps> = ({ onBack, onPlayFull }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);
  
  const content = MOCK_CONTENT.filter(m => m.trailerUrl).slice(0, 10);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(e => console.log("Auto-play error", e));
    }
  }, [currentIndex]);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % content.length);
  };

  const movie = content[currentIndex];

  return (
    <div className="fixed inset-0 z-[110] bg-black text-white flex flex-col h-full overflow-hidden">
      {/* Top Header */}
      <div className="absolute top-0 left-0 right-0 p-6 flex items-center justify-between z-50 bg-gradient-to-b from-black/80 to-transparent">
        <button onClick={onBack} className="p-2 hover:bg-white/10 rounded-full transition">
          <ArrowLeft className="w-6 h-6" />
        </button>
        <h2 className="text-xs font-black uppercase tracking-[0.3em]">Momentos Welvicha</h2>
        <div className="w-10" />
      </div>

      {/* Video Feed */}
      <div className="flex-1 relative" onClick={() => setIsPlaying(!isPlaying)}>
        <video
          ref={videoRef}
          src={movie.trailerUrl}
          autoPlay
          loop
          playsInline
          className="w-full h-full object-cover"
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
        />
        
        {!isPlaying && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/20">
            <Play className="w-20 h-20 fill-white/20 text-white" />
          </div>
        )}

        {/* Sidebar Actions */}
        <div className="absolute right-4 bottom-32 flex flex-col gap-8 z-50">
          <button className="flex flex-col items-center gap-1 group">
            <div className="p-3 bg-white/10 rounded-full group-hover:bg-red-500 transition-colors">
              <Heart className="w-7 h-7" />
            </div>
            <span className="text-[10px] font-bold">12k</span>
          </button>
          <button className="flex flex-col items-center gap-1 group">
            <div className="p-3 bg-white/10 rounded-full group-hover:bg-violet-600 transition-colors">
              <MessageSquare className="w-7 h-7" />
            </div>
            <span className="text-[10px] font-bold">452</span>
          </button>
          <button className="flex flex-col items-center gap-1 group">
            <div className="p-3 bg-white/10 rounded-full group-hover:bg-blue-500 transition-colors">
              <Share2 className="w-7 h-7" />
            </div>
            <span className="text-[10px] font-bold">Repôr</span>
          </button>
          <button onClick={(e) => { e.stopPropagation(); onPlayFull(movie); }} className="flex flex-col items-center gap-1 group">
            <div className="p-3 bg-violet-600 rounded-full animate-pulse">
              <Plus className="w-7 h-7" />
            </div>
            <span className="text-[10px] font-bold">Lista</span>
          </button>
        </div>

        {/* Movie Info Overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black via-black/40 to-transparent space-y-4">
          <div className="flex items-center gap-3">
            <img src={movie.thumbnail} className="w-12 h-16 rounded shadow-lg border border-white/20" alt="" />
            <div>
              <h3 className="text-xl font-black uppercase tracking-tight">{movie.title}</h3>
              <p className="text-[10px] text-violet-400 font-bold uppercase tracking-widest">{movie.category} • {movie.year}</p>
            </div>
          </div>
          <p className="text-sm text-white/70 line-clamp-2 max-w-[80%]">{movie.description}</p>
          <button 
            onClick={(e) => { e.stopPropagation(); onPlayFull(movie); }}
            className="w-full bg-white text-black py-4 rounded-xl font-black uppercase text-xs tracking-widest flex items-center justify-center gap-2 active:scale-95 transition-all"
          >
            <Play className="fill-current w-4 h-4" /> Assistir Obra Completa
          </button>
        </div>
      </div>
    </div>
  );
};

export default FastPreviews;
