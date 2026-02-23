
import React, { useState, useEffect, useMemo } from 'react';
import Navbar from './components/Navbar';
import BottomNav from './components/BottomNav';
import Hero from './components/Hero';
import ContentRow from './components/ContentRow';
import AIAssistant from './components/AIAssistant';
import AuthModal from './components/AuthModal';
import VideoPlayerModal from './components/VideoPlayerModal';
import StatsScreen from './components/StatsScreen';
import ActorsTriviaScreen from './components/ActorsTriviaScreen';
import LanguageSelectScreen from './components/LanguageSelectScreen';
import AdminDashboard from './components/AdminDashboard';
import WelcomeScreen from './components/WelcomeScreen';
import SubscriptionScreen from './components/SubscriptionScreen';
import DownloadsScreen from './components/DownloadsScreen';
import Logo from './components/Logo';
import MovieCard from './components/MovieCard';
import DynamicBackground from './components/DynamicBackground';
import { MOCK_CONTENT, TRANSLATIONS } from './constants';
import { User, MediaItem, ViewType } from './types';
import { Search } from 'lucide-react';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('welvicha_user');
    return saved ? JSON.parse(saved) : null;
  });
  
  const [allContent, setAllContent] = useState<MediaItem[]>(MOCK_CONTENT);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [activeMovie, setActiveMovie] = useState<MediaItem | null>(null);
  const [currentView, setCurrentView] = useState<ViewType>('home');
  const [selectedLanguage, setSelectedLanguage] = useState<string>('pt');
  const [showWelcome, setShowWelcome] = useState(true);
  const [hasSelectedInitialLang, setHasSelectedInitialLang] = useState(false);
  const [watchlist, setWatchlist] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isDarkMode, setIsDarkMode] = useState(true);
  
  // PWA Installation Logic
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [isPWAInstalled, setIsPWAInstalled] = useState(false);
  
  const t = TRANSLATIONS[selectedLanguage] || TRANSLATIONS.pt;

  useEffect(() => {
    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };

    const handleAppInstalled = () => {
      setIsPWAInstalled(true);
      setDeferredPrompt(null);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    window.addEventListener('appinstalled', handleAppInstalled);

    if (window.matchMedia('(display-mode: standalone)').matches || (window.navigator as any).standalone) {
      setIsPWAInstalled(true);
    }

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      window.removeEventListener('appinstalled', handleAppInstalled);
    };
  }, []);

  const handleInstallClick = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === 'accepted') {
        setIsPWAInstalled(true);
      }
      setDeferredPrompt(null);
    } else {
      alert("Para instalar Welvicha On:\n\nNo Android/Chrome: Clique nos 3 pontos e em 'Instalar'.\nNo iOS/Safari: Clique em 'Partilhar' e 'Adicionar ao Ecrã Principal'.");
    }
  };

  const loadContent = () => {
    const customContent = JSON.parse(localStorage.getItem('welvicha_custom_content') || '[]');
    setAllContent([...MOCK_CONTENT, ...customContent]);
  };

  const featuredMovie = useMemo(() => allContent.find(m => m.id === 'f_santana') || allContent[0], [allContent]);
  const watchlistItems = useMemo(() => allContent.filter(m => watchlist.includes(m.id)), [allContent, watchlist]);
  const premiumContent = useMemo(() => allContent.filter(m => m.isPremium), [allContent]);
  const newContent = useMemo(() => allContent.filter(m => m.isNew), [allContent]);
  const moviesContent = useMemo(() => allContent.filter(m => m.category === 'Filmes'), [allContent]);
  const culturalContent = useMemo(() => allContent.filter(m => ['Documentários', 'Kuduro & Música'].includes(m.category)), [allContent]);

  const handleLogin = (newUser: User) => {
    setUser(newUser);
    localStorage.setItem('welvicha_user', JSON.stringify(newUser));
    setIsAuthModalOpen(false);
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentView('home');
    localStorage.removeItem('welvicha_user');
  };

  const handlePlay = (movie: MediaItem) => {
    // RESOLUÇÃO SÉNIOR: Permitir acesso à tela de visualização mesmo sendo premium.
    // O modal lidará com a limitação (exibindo trailer ou pedindo assinatura).
    setActiveMovie(movie);
  };

  const handleLanguageUpdate = (langCode: string) => {
    setSelectedLanguage(langCode);
    localStorage.setItem('welvicha_lang', langCode);
    setHasSelectedInitialLang(true);
    setCurrentView('home');
  };

  useEffect(() => {
    loadContent();
    const savedLang = localStorage.getItem('welvicha_lang');
    if (savedLang) setSelectedLanguage(savedLang);

    const langInitialized = localStorage.getItem('welvicha_lang_initialized');
    if (langInitialized === 'true') setHasSelectedInitialLang(true);
    
    const loadUserData = () => {
      setWatchlist(JSON.parse(localStorage.getItem('welvicha_watchlist') || '[]'));
    };
    loadUserData();
    
    window.addEventListener('content_updated', loadContent);
    window.addEventListener('watchlist_updated', loadUserData);
    return () => {
      window.removeEventListener('watchlist_updated', loadUserData);
      window.removeEventListener('content_updated', loadContent);
    };
  }, []);

  if (showWelcome) return <WelcomeScreen onFinished={() => setShowWelcome(false)} />;
  if (!hasSelectedInitialLang) return <LanguageSelectScreen currentLanguage={selectedLanguage} onSelect={handleLanguageUpdate} onBack={() => {}} isInitial={true} />;

  const renderHomeContent = () => (
    <div className="pb-24 md:pb-0">
      <Hero movie={featuredMovie} onPlay={handlePlay} selectedLanguage={selectedLanguage} />
      <div className="relative z-10 md:-mt-10">
        <ContentRow title="Top 10 em Angola" items={allContent.slice(0, 10)} onPlay={handlePlay} variant="top10" />
        {watchlistItems.length > 0 && <ContentRow title="Minha Lista" items={watchlistItems} onPlay={handlePlay} />}
        <ContentRow title="Lançamentos Premium" items={premiumContent} onPlay={handlePlay} />
        <ContentRow title="Novas Produções" items={newContent} onPlay={handlePlay} />
        <ContentRow title="Cinema Nacional" items={moviesContent} onPlay={handlePlay} />
        <ContentRow title="Documentários & Kuduro" items={culturalContent} onPlay={handlePlay} />
      </div>
    </div>
  );

  const renderSearchView = () => {
    const filteredItems = allContent.filter(m => 
      m.title.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
      <div className="min-h-screen pt-24 px-4 md:px-12 pb-24">
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="relative">
            <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-indigo-300/40 w-6 h-6" />
            <input 
              type="text" 
              placeholder={t.searchPlaceholder} 
              value={searchQuery} 
              onChange={(e) => setSearchQuery(e.target.value)} 
              className="w-full bg-white/5 border border-white/10 rounded-2xl py-6 pl-16 pr-6 text-lg text-white outline-none focus:border-violet-500 transition-all" 
            />
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
            {filteredItems.map(movie => <MovieCard key={movie.id} movie={movie} onPlay={handlePlay} />)}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className={`relative min-h-screen ${isDarkMode ? 'bg-[#0a0514] text-white' : 'bg-white text-indigo-950'} transition-colors duration-500`}>
      {user && <DynamicBackground currentView={currentView} isDarkMode={isDarkMode} isVisible={currentView !== 'home' && !activeMovie} />}
      
      <Navbar 
        user={user} currentView={currentView} 
        onAuthClick={() => setIsAuthModalOpen(true)} onLogout={handleLogout} 
        onNavigate={setCurrentView} isDarkMode={isDarkMode}
        toggleTheme={() => setIsDarkMode(!isDarkMode)} selectedLanguage={selectedLanguage}
        canInstall={!!deferredPrompt || !isPWAInstalled} onInstall={handleInstallClick}
        onOpenChat={() => setIsChatOpen(true)}
      />

      <main className="relative z-10">
        {user ? (
          <>
            {currentView === 'home' && renderHomeContent()}
            {currentView === 'search' && renderSearchView()}
            {currentView === 'stats' && <StatsScreen onBack={() => setCurrentView('home')} />}
            {currentView === 'actors' && <ActorsTriviaScreen onBack={() => setCurrentView('home')} />}
            {currentView === 'subscription' && <SubscriptionScreen onBack={() => setCurrentView('home')} onSuccess={() => setCurrentView('home')} user={user} />}
            {currentView === 'downloads' && <DownloadsScreen onBack={() => setCurrentView('home')} onPlay={handlePlay} />}
            {currentView === 'admin-dashboard' && user?.role === 'admin' && <AdminDashboard onBack={() => setCurrentView('home')} />}
            {currentView === 'language-select' && <LanguageSelectScreen currentLanguage={selectedLanguage} onSelect={handleLanguageUpdate} onBack={() => setCurrentView('home')} />}
          </>
        ) : (
          <div className="h-screen flex items-center justify-center text-center px-4">
            <div className="max-w-2xl space-y-10">
              <Logo size="huge" className="mx-auto" />
              <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter leading-none">Cinema Angolano <br/>sem <span className="text-violet-500">limites</span>.</h1>
              <button onClick={() => setIsAuthModalOpen(true)} className="bg-violet-600 px-12 py-5 rounded-3xl font-black uppercase text-xl shadow-2xl transition-all active:scale-95">Começar Agora</button>
            </div>
          </div>
        )}
      </main>

      {user && <BottomNav currentView={currentView} onNavigate={setCurrentView} isDarkMode={isDarkMode} />}
      <VideoPlayerModal movie={activeMovie} onClose={() => setActiveMovie(null)} selectedLanguage={selectedLanguage} />
      <AuthModal isOpen={isAuthModalOpen} onClose={() => setIsAuthModalOpen(false)} onLogin={handleLogin} />
      <AIAssistant isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />
    </div>
  );
};

export default App;
