
import React, { useEffect, useRef, useState } from 'react';
import { 
  X, Volume2, VolumeX, Maximize, Play, Pause, Loader2, 
  Send, MessageSquare, Crown, Minimize2, Heart, Bookmark,
  Expand, Settings, ThumbsUp, ThumbsDown, AlertCircle,
  Share2, RotateCcw, RotateCw, Copy, Facebook, Instagram, MessageCircle as WhatsApp,
  Subtitles, User as UserIcon, MoreHorizontal
} from 'lucide-react';
import { MediaItem } from '../types';
import { TRANSLATIONS } from '../constants';

interface Comment {
  id: string;
  userName: string;
  userAvatar?: string;
  text: string;
  timestamp: string;
  likes: number;
}

interface VideoPlayerModalProps {
  movie: MediaItem | null;
  onClose: () => void;
  selectedLanguage: string;
}

const VideoPlayerModal: React.FC<VideoPlayerModalProps> = ({ movie, onClose, selectedLanguage }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(1);
  const [isFullscreen, setIsFullscreen] = useState(false);
  
  const [resolution, setResolution] = useState('4K');
  const [showResMenu, setShowResMenu] = useState(false);
  const [showSubtitleMenu, setShowSubtitleMenu] = useState(false);
  const [activeSubtitle, setActiveSubtitle] = useState<string>(selectedLanguage);
  
  const [showShareMenu, setShowShareMenu] = useState(false);
  const [showVolumeSlider, setShowVolumeSlider] = useState(false);
  const [isCopied, setIsCopied] = useState(false);

  // Estados dos Comentários
  const [comments, setComments] = useState<Comment[]>([]);
  const [newComment, setNewComment] = useState('');
  const [currentUser, setCurrentUser] = useState<any>(null);

  const t = TRANSLATIONS[selectedLanguage] || TRANSLATIONS.pt;

  useEffect(() => {
    const savedUser = localStorage.getItem('welvicha_user');
    if (savedUser) setCurrentUser(JSON.parse(savedUser));

    if (movie) {
      const savedComments = localStorage.getItem(`welvicha_comments_${movie.id}`);
      if (savedComments) {
        setComments(JSON.parse(savedComments));
      } else {
        const initialComments: Comment[] = [
          { id: '1', userName: 'António J.', text: 'Orgulho no cinema nacional! Grande produção.', timestamp: 'Há 2 horas', likes: 12 },
          { id: '2', userName: 'Marta B.', text: 'A qualidade da imagem está surreal. Parabéns Welvicha.', timestamp: 'Há 5 horas', likes: 8 }
        ];
        setComments(initialComments);
      }
    }
  }, [movie]);

  useEffect(() => {
    if (videoRef.current && movie?.subtitles) {
      const tracks = videoRef.current.textTracks;
      for (let i = 0; i < tracks.length; i++) {
        tracks[i].mode = tracks[i].language === activeSubtitle ? 'showing' : 'hidden';
      }
    }
  }, [activeSubtitle, isLoading, movie]);

  useEffect(() => {
    // RESOLUÇÃO SÉNIOR: Garantir que Mandarim (zh) e Russo (ru) funcionem no carregamento
    if (movie?.subtitles?.some(s => s.lang === selectedLanguage)) {
      setActiveSubtitle(selectedLanguage);
    }
  }, [selectedLanguage, movie]);

  useEffect(() => {
    const handleFullscreenChange = () => setIsFullscreen(!!document.fullscreenElement);
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  if (!movie) return null;

  const isFreePreview = movie.isPremium && currentUser?.plan !== 'premium';

  const toggleFullscreen = async () => {
    if (!document.fullscreenElement) {
      await containerRef.current?.requestFullscreen();
    } else {
      await document.exitFullscreen();
    }
  };

  const handleSeek = (seconds: number) => {
    if (videoRef.current) videoRef.current.currentTime += seconds;
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const v = parseFloat(e.target.value);
    setVolume(v);
    if (videoRef.current) videoRef.current.volume = v;
    setIsMuted(v === 0);
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(`${window.location.origin}?movie=${movie.id}`);
    setIsCopied(true);
    setTimeout(() => {
      setIsCopied(false);
      setShowShareMenu(false);
    }, 2000);
  };

  const handleError = () => {
    setHasError(true);
    setIsLoading(false);
  };

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim() || !currentUser) return;

    const comment: Comment = {
      id: Date.now().toString(),
      userName: currentUser.name,
      userAvatar: currentUser.avatar,
      text: newComment,
      timestamp: 'Agora mesmo',
      likes: 0
    };

    const updatedComments = [comment, ...comments];
    setComments(updatedComments);
    localStorage.setItem(`welvicha_comments_${movie.id}`, JSON.stringify(updatedComments));
    setNewComment('');
  };

  return (
    <div ref={containerRef} className={`fixed inset-0 z-[150] bg-[#0a0514] flex flex-col transition-all duration-500 ${isFullscreen ? '' : 'overflow-y-auto'}`}>
      
      <div className={`relative w-full bg-black flex-shrink-0 group ${isFullscreen ? 'h-screen' : 'aspect-video'}`}>
        {isLoading && (
          <div className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-black/60 backdrop-blur-md">
            <Loader2 className="w-12 h-12 text-violet-600 animate-spin" />
            <p className="text-[10px] font-black uppercase tracking-widest mt-4 text-white">Sincronizando Welvicha Core...</p>
          </div>
        )}

        {isFreePreview && !isLoading && (
           <div className="absolute top-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-3 px-6 py-3 bg-amber-500 rounded-full shadow-2xl animate-in slide-in-from-top-4">
              <Crown className="w-4 h-4 text-white" />
              <span className="text-[10px] font-black uppercase text-white tracking-widest">{t.previewMode}</span>
           </div>
        )}

        {hasError && (
          <div className="absolute inset-0 z-[60] flex flex-col items-center justify-center bg-[#0a0514] px-6 text-center">
            <AlertCircle className="w-16 h-16 text-red-500 mb-4" />
            <h3 className="text-white font-black uppercase text-xl">Erro de Transmissão</h3>
            <p className="text-white/40 text-sm mt-2 max-w-md">Não foi possível carregar este conteúdo. Verifique sua conexão ou tente novamente mais tarde.</p>
            <button onClick={onClose} className="mt-8 bg-violet-600 text-white px-8 py-3 rounded-xl font-black uppercase text-xs tracking-widest">Fechar Player</button>
          </div>
        )}
        
        <video 
          ref={videoRef} 
          src={movie.trailerUrl} 
          autoPlay 
          muted={isMuted}
          className="w-full h-full object-contain"
          onPlay={() => setIsPlaying(true)} 
          onPause={() => setIsPlaying(false)}
          onTimeUpdate={() => setCurrentTime(videoRef.current?.currentTime || 0)}
          onLoadedMetadata={() => { setDuration(videoRef.current?.duration || 0); setIsLoading(false); }}
          crossOrigin="anonymous"
          onError={handleError}
        >
          {movie.subtitles?.map(sub => (
            <track key={sub.lang} label={sub.label} src={sub.src} srclang={sub.lang} kind="subtitles" />
          ))}
        </video>
        
        {!hasError && (
          <div className="absolute inset-0 z-40 bg-gradient-to-t from-black/90 via-transparent to-black/60 opacity-0 group-hover:opacity-100 transition-opacity p-6 flex flex-col justify-between">
            <div className="flex justify-between items-start">
              <button onClick={onClose} className="p-3 bg-black/40 rounded-2xl hover:bg-red-600 transition-all text-white"><X /></button>
              <div className="text-center">
                <h2 className="text-xl font-black text-white uppercase tracking-tighter">{movie.title}</h2>
                <p className="text-[10px] text-violet-400 font-bold uppercase tracking-widest">{t.qualitySeal}</p>
              </div>
              
              <div className="flex items-center gap-3">
                <div className="relative">
                  <button onClick={() => { setShowSubtitleMenu(!showSubtitleMenu); setShowResMenu(false); }} className={`flex items-center gap-2 p-3 rounded-2xl bg-black/40 border ${activeSubtitle !== 'none' ? 'border-violet-500' : 'border-white/5'} text-white hover:bg-violet-600 transition-all`}>
                    <Subtitles className="w-5 h-5" />
                    <span className="text-[10px] font-black uppercase tracking-widest">{activeSubtitle === 'none' ? t.none : activeSubtitle}</span>
                  </button>
                  {showSubtitleMenu && (
                    <div className="absolute top-full right-0 mt-2 w-48 bg-[#120d26] border border-white/10 rounded-xl overflow-hidden shadow-2xl animate-in fade-in slide-in-from-top-2 z-50">
                      <button onClick={() => { setActiveSubtitle('none'); setShowSubtitleMenu(false); }} className={`w-full text-left px-4 py-3 text-[10px] font-black uppercase ${activeSubtitle === 'none' ? 'bg-violet-600' : 'hover:bg-white/5'}`}>{t.none}</button>
                      {movie.subtitles?.map(sub => (
                        <button key={sub.lang} onClick={() => { setActiveSubtitle(sub.lang); setShowSubtitleMenu(false); }} className={`w-full text-left px-4 py-3 text-[10px] font-black uppercase ${activeSubtitle === sub.lang ? 'bg-violet-600' : 'hover:bg-white/5'}`}>{sub.label}</button>
                      ))}
                    </div>
                  )}
                </div>

                <div className="relative">
                  <button onClick={() => { setShowResMenu(!showResMenu); setShowSubtitleMenu(false); }} className={`flex items-center gap-2 p-3 rounded-2xl bg-black/40 border border-white/5 text-white hover:bg-violet-600 transition-all`}>
                    <Settings className="w-5 h-5" />
                    <span className="text-[10px] font-black">{resolution}</span>
                  </button>
                  {showResMenu && (
                    <div className="absolute top-full right-0 mt-2 w-32 bg-[#120d26] border border-white/10 rounded-xl overflow-hidden shadow-2xl animate-in fade-in slide-in-from-top-2 z-50">
                      {['4K', '1080p', '720p', 'Auto'].map(res => (
                        <button key={res} onClick={() => { setResolution(res); setShowResMenu(false); }} className={`w-full text-left px-4 py-3 text-[10px] font-black uppercase ${resolution === res ? 'bg-violet-600' : 'hover:bg-white/5'}`}>{res}</button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
            
            <div className="space-y-4">
              <div className="h-1.5 w-full bg-white/10 rounded-full cursor-pointer relative" onClick={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const pos = (e.clientX - rect.left) / rect.width;
                if (videoRef.current) videoRef.current.currentTime = pos * duration;
              }}>
                <div className="h-full bg-violet-600" style={{ width: `${(currentTime/duration)*100}%` }} />
              </div>

              <div className="flex justify-between items-center">
                <div className="flex items-center gap-6">
                  <div className="flex items-center gap-4">
                    <button onClick={() => handleSeek(-10)} className="text-white hover:text-violet-400" title={t.backward}><RotateCcw /></button>
                    <button onClick={() => isPlaying ? videoRef.current?.pause() : videoRef.current?.play()} className="text-white hover:scale-110 transition-transform">
                      {isPlaying ? <Pause className="w-10 h-10 fill-current" /> : <Play className="w-10 h-10 fill-current" />}
                    </button>
                    <button onClick={() => handleSeek(10)} className="text-white hover:text-violet-400" title={t.forward}><RotateCw /></button>
                  </div>

                  <div className="flex items-center gap-2 group/vol" onMouseEnter={() => setShowVolumeSlider(true)} onMouseLeave={() => setShowVolumeSlider(false)}>
                    <button onClick={() => setIsMuted(!isMuted)} className="text-white">{isMuted ? <VolumeX /> : <Volume2 />}</button>
                    <div className={`transition-all duration-300 overflow-hidden flex items-center ${showVolumeSlider ? 'w-24 opacity-100' : 'w-0 opacity-0'}`}>
                      <input type="range" min="0" max="1" step="0.1" value={volume} onChange={handleVolumeChange} className="w-20 accent-violet-500" />
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-4 relative">
                  <button onClick={() => setShowShareMenu(!showShareMenu)} className="p-3 bg-black/40 rounded-2xl hover:bg-violet-600 text-white transition-all">
                    <Share2 className="w-5 h-5" />
                  </button>
                  
                  {showShareMenu && (
                    <div className="absolute bottom-full right-0 mb-4 w-48 bg-[#0a0514]/95 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden shadow-3xl animate-in slide-in-from-bottom-2">
                      <button onClick={handleCopyLink} className="w-full flex items-center gap-3 px-4 py-4 hover:bg-white/5 transition-colors group">
                        <div className={`p-2 rounded-lg ${isCopied ? 'bg-green-500 text-white' : 'bg-white/5 text-violet-400 group-hover:bg-violet-600 group-hover:text-white'}`}>
                          {isCopied ? <Loader2 className="w-4 h-4 animate-spin" /> : <Copy className="w-4 h-4" />}
                        </div>
                        <span className="text-[10px] font-black uppercase text-white">{isCopied ? t.copied : t.copyLink}</span>
                      </button>
                      <div className="grid grid-cols-3 gap-1 p-2 border-t border-white/5">
                        <button className="p-3 hover:bg-white/5 rounded-xl text-white flex justify-center"><WhatsApp className="w-4 h-4" /></button>
                        <button className="p-3 hover:bg-white/5 rounded-xl text-white flex justify-center"><Instagram className="w-4 h-4" /></button>
                        <button className="p-3 hover:bg-white/5 rounded-xl text-white flex justify-center"><Facebook className="w-4 h-4" /></button>
                      </div>
                    </div>
                  )}

                  <button onClick={toggleFullscreen} className="text-white hover:text-violet-400"><Expand className="w-7 h-7" /></button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {!isFullscreen && (
        <div className="max-w-5xl mx-auto px-6 py-12 space-y-12">
           <div className="space-y-4">
              <div className="flex items-center gap-3">
                <span className="bg-violet-600 text-[10px] font-black px-3 py-1 rounded text-white uppercase tracking-widest">{t.qualitySeal}</span>
                {movie.isPremium && <span className="bg-amber-500 text-[10px] font-black px-3 py-1 rounded text-white uppercase tracking-widest">{t.premiumBadge}</span>}
              </div>
              <h1 className="text-5xl font-black text-white uppercase tracking-tighter">{movie.title}</h1>
              <p className="text-white/40 text-xs font-bold uppercase tracking-widest">{movie.year} • {movie.duration} • {movie.category}</p>
           </div>
           
           <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
              <div className="lg:col-span-8 space-y-12">
                 <div className="space-y-10">
                    <h2 className="text-2xl font-black text-white uppercase tracking-tight flex items-center gap-3">
                       <MessageSquare className="text-violet-500" /> {t.forum} <span className="text-white/20 ml-2">({comments.length})</span>
                    </h2>
                    
                    {currentUser ? (
                      <div className="flex gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-violet-600 shrink-0 overflow-hidden shadow-lg border-2 border-white/10">
                          {currentUser.avatar ? <img src={currentUser.avatar} className="w-full h-full object-cover" /> : <UserIcon className="w-full h-full p-3 text-white" />}
                        </div>
                        <form onSubmit={handleAddComment} className="flex-1 relative group">
                           <input 
                            type="text" 
                            placeholder="Escreva a sua opinião..." 
                            value={newComment}
                            onChange={(e) => setNewComment(e.target.value)}
                            className="w-full bg-white/5 border border-white/5 rounded-2xl py-4 pl-6 pr-16 text-sm text-white outline-none focus:border-violet-500/50 transition-all focus:bg-white/10"
                           />
                           <button type="submit" className="absolute right-2 top-1/2 -translate-y-1/2 p-2.5 bg-violet-600 text-white rounded-xl shadow-lg hover:scale-105 transition-all">
                             <Send className="w-4 h-4" />
                           </button>
                        </form>
                      </div>
                    ) : (
                      <div className="p-8 bg-white/5 border border-dashed border-white/10 rounded-3xl text-center">
                        <p className="text-white/30 text-xs font-black uppercase tracking-widest">Inicie sessão para participar no fórum.</p>
                      </div>
                    )}

                    <div className="space-y-6">
                       {comments.map((comment) => (
                         <div key={comment.id} className="flex gap-4 group animate-in slide-in-from-left-4 duration-500">
                            <div className="w-10 h-10 rounded-xl bg-[#1a1436] shrink-0 overflow-hidden border border-white/10">
                               {comment.userAvatar ? <img src={comment.userAvatar} className="w-full h-full object-cover" /> : <UserIcon className="w-full h-full p-2 text-white/20" />}
                            </div>
                            <div className="flex-1 space-y-1">
                               <div className="flex items-center justify-between">
                                  <div className="flex items-center gap-2">
                                     <span className="text-[10px] font-black text-white uppercase tracking-tight">{comment.userName}</span>
                                     <span className="text-[8px] font-bold text-white/20 uppercase">{comment.timestamp}</span>
                                  </div>
                                  <button className="opacity-0 group-hover:opacity-100 transition-opacity text-white/20 hover:text-white">
                                     <MoreHorizontal className="w-4 h-4" />
                                  </button>
                               </div>
                               <p className="text-sm text-indigo-100/60 leading-relaxed">{comment.text}</p>
                               <div className="flex items-center gap-4 pt-2">
                                  <button className="flex items-center gap-1.5 text-[9px] font-black text-white/30 hover:text-violet-400 transition-colors uppercase">
                                     <ThumbsUp className="w-3 h-3" /> {comment.likes > 0 ? comment.likes : 'Gosto'}
                                  </button>
                                  <button className="text-[9px] font-black text-white/30 hover:text-white transition-colors uppercase">Responder</button>
                               </div>
                            </div>
                         </div>
                       ))}
                    </div>
                 </div>
              </div>

              <div className="lg:col-span-4">
                 <div className="p-10 bg-white/5 rounded-[40px] border border-white/5 space-y-6 sticky top-32">
                    <h3 className="text-[11px] font-black text-violet-400 uppercase tracking-widest">{t.synopsis}</h3>
                    <p className="text-sm text-indigo-100/60 italic leading-relaxed">{movie.description}</p>
                    
                    {isFreePreview && (
                      <div className="p-6 bg-amber-500/10 border border-amber-500/30 rounded-3xl space-y-4">
                        <div className="flex items-center gap-3 text-amber-500">
                           <Crown className="w-5 h-5" />
                           <span className="text-[10px] font-black uppercase tracking-widest">Conteúdo VIP</span>
                        </div>
                        <p className="text-[10px] text-white/60 font-medium leading-relaxed">Este é um preview exclusivo. Para assistir a obra completa sem limites, torne-se um membro Premium.</p>
                      </div>
                    )}

                    <div className="pt-6 border-t border-white/5 flex flex-wrap gap-2">
                       <button className="p-4 bg-white/5 hover:bg-violet-600 rounded-2xl text-white transition-all shadow-xl group">
                          <Heart className="w-5 h-5 group-active:scale-125 transition-transform" />
                       </button>
                       <button className="p-4 bg-white/5 hover:bg-violet-600 rounded-2xl text-white transition-all shadow-xl">
                          <Bookmark className="w-5 h-5" />
                       </button>
                    </div>
                 </div>
              </div>
           </div>
        </div>
      )}
    </div>
  );
};

export default VideoPlayerModal;
