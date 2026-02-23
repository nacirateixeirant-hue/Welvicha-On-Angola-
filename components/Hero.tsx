
import React, { useState, useRef, useEffect } from 'react';
import { Play, Check, Plus, Volume2, VolumeX } from 'lucide-react';
import { MediaItem } from '../types';
import { TRANSLATIONS } from '../constants';

interface HeroProps {
  movie: MediaItem;
  onPlay: (movie: MediaItem) => void;
  selectedLanguage: string;
}

const Hero: React.FC<HeroProps> = ({ movie, onPlay, selectedLanguage }) => {
  const [isMuted, setIsMuted] = useState(true);
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);
  const [isInList, setIsInList] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const t = TRANSLATIONS[selectedLanguage] || TRANSLATIONS.pt;

  useEffect(() => {
    const watchlist = JSON.parse(localStorage.getItem('welvicha_watchlist') || '[]');
    setIsInList(watchlist.includes(movie.id));
    
    let playPromise: Promise<void> | null = null;
    if (videoRef.current) {
      playPromise = videoRef.current.play();
      playPromise?.catch(error => {
        console.warn("Hero auto-play deferred due to interaction policy", error);
      });
    }

    return () => {
      if (videoRef.current) {
        videoRef.current.pause();
        videoRef.current.src = "";
        videoRef.current.load();
      }
    };
  }, [movie]);

  const toggleList = () => {
    const list = JSON.parse(localStorage.getItem('welvicha_watchlist') || '[]');
    const newList = isInList ? list.filter((id: string) => id !== movie.id) : [...list, movie.id];
    localStorage.setItem('welvicha_watchlist', JSON.stringify(newList));
    setIsInList(!isInList);
    window.dispatchEvent(new Event('watchlist_updated'));
  };

  return (
    <div className="relative h-[85vh] md:h-[95vh] w-full overflow-hidden bg-black flex items-center justify-center">
      <img 
        src={movie.heroImage} 
        alt={movie.title}
        className={`absolute inset-0 w-full h-full object-cover brightness-[0.6] transition-opacity duration-700 ${isVideoLoaded ? 'opacity-0' : 'opacity-100'}`}
      />

      {movie.trailerUrl && (
        <video
          ref={videoRef}
          src={movie.trailerUrl}
          autoPlay
          loop
          muted={isMuted}
          playsInline
          onCanPlay={() => setIsVideoLoaded(true)}
          className={`absolute inset-0 w-full h-full object-cover brightness-[0.5] transition-opacity duration-700 ${isVideoLoaded ? 'opacity-100' : 'opacity-0'}`}
        />
      )}

      <div className="absolute inset-0 bg-gradient-to-r from-[#0a0514] via-[#0a0514]/40 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0a0514] via-transparent to-transparent" />
      
      <div className="relative h-full w-full flex flex-col justify-center px-4 md:px-12 max-w-4xl space-y-6 z-10">
        <div className="flex items-center gap-3">
           <div className="px-3 py-1 bg-violet-600 text-[10px] font-black uppercase text-white shadow-lg">Welvicha Destaque</div>
           {movie.isPremium && <div className="px-3 py-1 bg-amber-500 text-[10px] font-black uppercase text-white shadow-lg">Premium</div>}
        </div>

        <h1 className="text-5xl md:text-8xl font-black text-white leading-none uppercase tracking-tighter drop-shadow-2xl">
          {movie.title}
        </h1>
        
        <p className="text-sm md:text-lg text-indigo-100/80 font-medium max-w-xl leading-relaxed line-clamp-3">
          {movie.description}
        </p>
        
        <div className="flex flex-wrap items-center gap-4 pt-4">
          <button 
            onClick={() => onPlay(movie)}
            className="flex items-center gap-3 bg-white text-[#0a0514] px-10 py-4 rounded-xl hover:bg-violet-50 transition-all font-black text-sm md:text-xl active:scale-95"
          >
            <Play className="fill-current w-5 h-5 md:w-6 md:h-6" /> {t.play}
          </button>
          
          <button 
            onClick={toggleList}
            className="flex items-center gap-3 bg-white/10 text-white px-8 py-4 rounded-xl hover:bg-white/20 transition-all font-black text-sm md:text-xl backdrop-blur-xl border border-white/10"
          >
            {isInList ? <Check className="w-5 h-5 text-green-500" /> : <Plus className="w-5 h-5 text-violet-400" />} {t.myList}
          </button>
        </div>
      </div>

      <button 
        onClick={() => setIsMuted(!isMuted)}
        className="absolute bottom-10 right-10 z-20 p-4 bg-black/40 rounded-full border border-white/10 text-white hover:bg-violet-600/40 transition-all"
      >
        {isMuted ? <VolumeX className="w-6 h-6" /> : <Volume2 className="w-6 h-6" />}
      </button>
    </div>
  );
};

export default Hero;
