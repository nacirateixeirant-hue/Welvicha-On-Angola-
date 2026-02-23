
import React, { useState, useEffect } from 'react';
import { Play, Heart, Bookmark } from 'lucide-react';
import { MediaItem } from '../types';

interface MovieCardProps {
  movie: MediaItem;
  onPlay: (movie: MediaItem) => void;
  selectedLanguage?: string;
}

const MovieCard: React.FC<MovieCardProps> = ({ movie, onPlay }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    const checkLists = () => {
      const favList = JSON.parse(localStorage.getItem('welvicha_watchlist') || '[]');
      setIsFavorite(favList.includes(movie.id));
    };

    checkLists();
    window.addEventListener('watchlist_updated', checkLists);
    return () => window.removeEventListener('watchlist_updated', checkLists);
  }, [movie.id]);

  const toggleFavorite = (e: React.MouseEvent) => {
    e.stopPropagation();
    const list = JSON.parse(localStorage.getItem('welvicha_watchlist') || '[]');
    const newList = isFavorite ? list.filter((id: string) => id !== movie.id) : [...list, movie.id];
    localStorage.setItem('welvicha_watchlist', JSON.stringify(newList));
    setIsFavorite(!isFavorite);
    window.dispatchEvent(new Event('watchlist_updated'));
  };

  return (
    <div 
      className="relative min-w-[160px] h-[240px] md:min-w-[240px] md:h-[135px] rounded-lg transition-all duration-500 cursor-pointer group hover:scale-[1.05] hover:z-30 will-change-transform"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {movie.isNew && (
        <div className="absolute top-2 left-2 z-10 bg-violet-600 text-white text-[9px] md:text-[10px] font-black px-2 py-0.5 rounded shadow-[0_0_15px_rgba(124,58,237,0.6)] uppercase tracking-tighter">
          Novo
        </div>
      )}
      
      <img 
        src={movie.thumbnail} 
        alt={movie.title}
        loading="lazy"
        className="w-full h-full object-cover rounded-lg shadow-lg group-hover:opacity-0 group-hover:shadow-[0_0_30px_rgba(124,58,237,0.4)] transition-all duration-500 bg-[#1a1436]"
      />
      
      {isHovered && (
        <div className="absolute top-0 left-0 w-full h-full scale-125 md:scale-150 z-20 bg-[#120d26] rounded-xl shadow-[0_20px_50px_rgba(0,0,0,0.9),0_0_30px_rgba(124,58,237,0.3)] border border-white/10 transition-all duration-300 overflow-hidden animate-in zoom-in-95">
           <div className="relative w-full h-[60%] overflow-hidden">
             <img 
              src={movie.thumbnail} 
              alt={movie.title}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#120d26] via-transparent to-transparent" />
          </div>
          <div className="p-3 space-y-2">
            <div className="flex items-center gap-2">
              <div 
                onClick={(e) => { e.stopPropagation(); onPlay(movie); }}
                className="p-1.5 rounded-full bg-white text-[#0a0514] hover:bg-violet-600 hover:text-white transition-all shadow-lg active:scale-90"
              >
                <Play className="w-3 h-3 fill-current" />
              </div>
              <div 
                onClick={toggleFavorite}
                className={`p-1.5 rounded-full border transition-all ${isFavorite ? 'bg-red-600/20 border-red-500 text-red-500 shadow-[0_0_15px_rgba(239,68,68,0.4)]' : 'border-white/10 text-white/60 hover:bg-white/10 hover:text-white'}`}
              >
                <Heart className={`w-3 h-3 ${isFavorite ? 'fill-current' : ''}`} />
              </div>
            </div>
            
            <div className="text-[8px] md:text-[9px] text-white font-modern font-black uppercase truncate tracking-[0.1em] leading-tight">
              {movie.title}
            </div>

            <div className="flex items-center gap-1.5 text-[6px] md:text-[8px] font-bold text-white/60">
              <span className="text-violet-400 font-black">Angola+</span>
              <span className="border border-white/10 px-1 rounded-sm">{movie.rating}</span>
              <span className="opacity-60">{movie.duration}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MovieCard;
