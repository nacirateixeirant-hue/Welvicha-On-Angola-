
export interface SubtitleTrack {
  label: string;
  src: string;
  lang: string;
}

export interface MediaItem {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  heroImage: string;
  category: Category;
  year: number;
  duration: string;
  rating: string;
  isNew?: boolean;
  isPremium?: boolean;
  type: 'movie' | 'series' | 'documentary' | 'cartoon' | 'soapopera';
  trailerUrl?: string; // Standardized to .mp4
  subtitles?: SubtitleTrack[];
  rank?: number; 
}

export interface DownloadItem extends MediaItem {
  progress: number;
  status: 'downloading' | 'completed' | 'paused';
  fileSize: string;
}

export interface Invoice {
  id: string;
  date: string;
  amount: string;
  method: string;
  plan: string;
}

export interface Actor {
  id: string;
  name: string;
  photo: string;
  videoUrl?: string; // New field for MP4 acting reels
  trivia: string[];
  notableWork: string;
}

export type Category = 
  | 'Em Destaque' 
  | 'Filmes' 
  | 'Séries' 
  | 'Novelas' 
  | 'Desenhos Animados' 
  | 'Documentários' 
  | 'Kuduro & Música' 
  | 'Clássicos de Luanda';

export type ViewType = 'home' | 'search' | 'downloads' | 'profile' | 'stats' | 'actors' | 'language-select' | 'admin-dashboard' | 'subscription';

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export interface User {
  name: string;
  email: string;
  avatar?: string;
  birthDate?: string;
  country?: string;
  city?: string;
  phone?: string;
  plan?: 'free' | 'premium';
  userCategory?: 'associado' | 'cliente';
  role?: 'user' | 'admin';
  paymentHistory?: Invoice[];
}

export type AuthMode = 'login' | 'register' | 'forgot-password';

export interface Language {
  id: string;
  name: string;
  nativeName: string;
  code: string;
}

export interface PaymentMethod {
  id: 'mcx' | 'unitel-money' | 'visa';
  name: string;
  icon: string;
  color: string;
}
