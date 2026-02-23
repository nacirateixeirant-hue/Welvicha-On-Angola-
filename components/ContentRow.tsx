
import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight, Film, Tv, Theater, Ghost, Library, Sparkles, TrendingUp } from 'lucide-react';
import { MediaItem } from '../types';
import MovieCard from './MovieCard';

interface ContentRowProps {
  title: string;
  items: MediaItem[];
  onPlay: (movie: MediaItem) => void;
  variant?: 'default' | 'top10';
}

const CATEGORY_ICONS: Record<string, React.ReactNode> = {
  'Telenovelas de Prestígio': <Theater className="w-5 h-5" />,
  'Cinema de Excelência': <Film className="w-5 h-5" />,
  'Séries Originais Welvicha': <Tv className="w-5 h-5" />,
  'Conteúdo Infantil Educativo': <Ghost className="w-5 h-5" />,
  'Realidade e História': <Library className="w-5 h-5" />,
  'Lançamentos Recentes': <Sparkles className="w-5 h-5 text-violet-400" />,
  'Top 10 em Angola': <TrendingUp className="w-5 h-5 text-amber-500" />
};

const ContentRow: React.FC<ContentRowProps> = ({ title, items, onPlay, variant = 'default' }) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  if (items.length === 0) return null;

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollTo = direction === 'left' ? scrollLeft - clientWidth : scrollLeft + clientWidth;
      scrollRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  return (
    <div className="relative space-y-2 md:space-y-4 px-4 md:px-12 my-8 md:my-12">
      <div className="flex items-center gap-2 group cursor-pointer w-fit">
        <div className="p-1.5 bg-violet-600/10 rounded-lg text-violet-500 group-hover:bg-violet-600 group-hover:text-white transition-all">
          {CATEGORY_ICONS[title] || <Sparkles className="w-5 h-5" />}
        </div>
        <h2 className="text-lg md:text-2xl font-black text-white transition-colors group-hover:text-violet-500 uppercase tracking-tighter">
          {title}
        </h2>
      </div>
      
      <div className="group/row relative">
        <button 
          onClick={() => scroll('left')}
          className="absolute left-0 top-0 bottom-0 z-40 w-10 md:w-12 bg-black/60 opacity-0 group-hover/row:opacity-100 transition-opacity flex items-center justify-center hover:bg-violet-900/40"
        >
          <ChevronLeft className="text-white w-8 h-8" />
        </button>
        
        <div 
          ref={scrollRef}
          className="flex items-center gap-3 md:gap-6 overflow-x-hidden scroll-smooth py-4 no-scrollbar"
        >
          {items.map((item, index) => (
            <div key={item.id} className="relative flex items-end">
              {variant === 'top10' && (
                <div className="absolute -left-6 bottom-0 z-10 select-none pointer-events-none">
                  <span className="text-[180px] font-black leading-none text-black stroke-violet-500/30 tracking-tighter" style={{ WebkitTextStroke: '2px rgba(124,58,237,0.3)' }}>
                    {index + 1}
                  </span>
                </div>
              )}
              <div className={variant === 'top10' ? 'ml-12' : ''}>
                <MovieCard movie={item} onPlay={onPlay} />
              </div>
            </div>
          ))}
        </div>

        <button 
          onClick={() => scroll('right')}
          className="absolute right-0 top-0 bottom-0 z-40 w-10 md:w-12 bg-black/60 opacity-0 group-hover/row:opacity-100 transition-opacity flex items-center justify-center hover:bg-violet-900/40"
        >
          <ChevronRight className="text-white w-8 h-8" />
        </button>
      </div>
    </div>
  );
};

export default ContentRow;
