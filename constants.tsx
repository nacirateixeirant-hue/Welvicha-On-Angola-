
import { MediaItem, Category, Actor, User, Language, PaymentMethod } from './types';

export const SAMPLE_TRAILER = "https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4";
export const ACTOR_REEL_SAMPLE = "https://storage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4";

export const BACKGROUND_GALLERY = [
  './input_file_1.png', './input_file_2.png', './input_file_3.png', './input_file_4.png',
  './input_file_5.png', './input_file_6.png', './input_file_7.png', './input_file_8.png',
  './input_file_9.png', './input_file_10.png', './input_file_11.png', './input_file_12.png',
  './input_file_13.png', './input_file_14.png', './input_file_15.png', './input_file_16.png',
  './input_file_17.png', './input_file_18.png', './input_file_19.png', './input_file_20.png'
];

export const MOCK_ACTORS: Actor[] = [
  {
    id: 'a1',
    name: 'Lesliana Pereira',
    photo: 'https://images.unsplash.com/photo-1531123897727-8f129e16fd3c?q=80&w=1974&auto=format&fit=crop',
    videoUrl: ACTOR_REEL_SAMPLE,
    trivia: ['Miss Angola 2008', 'Protagonista de Njinga', 'Vencedora do AMAA'],
    notableWork: 'Njinga: Rainha de Angola'
  },
  {
    id: 'a2',
    name: 'Sílvio Nascimento',
    photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1974&auto=format&fit=crop',
    videoUrl: SAMPLE_TRAILER,
    trivia: ['Estrela de Jikulumessu', 'Carreira Internacional', 'Embaixador Welvicha'],
    notableWork: 'Windeck'
  }
];

export const ADMIN_CONFIG: User = {
  name: 'Indira Teixeira',
  email: 'indira.teixeira@welvicha.com',
  role: 'admin',
  plan: 'premium',
  avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1974&auto=format&fit=crop'
};

export const PAYMENT_METHODS: PaymentMethod[] = [
  { id: 'mcx', name: 'Multicaixa Express', icon: 'https://www.emis.co.ao/wp-content/uploads/2019/04/Logo-MCX-Express-300x300.png', color: 'bg-blue-600' },
  { id: 'unitel-money', name: 'Unitel Money', icon: 'https://unitelmoney.ao/wp-content/uploads/2021/08/Logo-Unitel-Money-1.png', color: 'bg-orange-500' }
];

export const SUBSCRIPTION_PLANS = [
  { id: 'monthly', name: 'Mensal Welvicha', price: '2.500', period: 'Mês', features: ['Streaming 4K', 'Sem Anúncios', 'Legendas em Kimbundu', 'Download Offline'] },
  { id: 'quarterly', name: 'Trimestral Welvicha', price: '6.500', period: '3 Meses', features: ['Acesso Premium', '15% Desconto', 'Acesso Antecipado'], recommended: true },
  { id: 'annual', name: 'Anual Welvicha', price: '22.000', period: 'Ano', features: ['Melhor Valor', '2 Meses Grátis', 'Convites VIP'] }
];

export const CATEGORIES: Category[] = [
  'Em Destaque', 'Filmes', 'Séries', 'Novelas', 'Desenhos Animados', 'Documentários', 'Kuduro & Música', 'Clássicos de Luanda'
];

export const LANGUAGES: Language[] = [
  { id: '1', name: 'Português', nativeName: 'Português', code: 'pt' },
  { id: '2', name: 'Inglês', nativeName: 'English', code: 'en' },
  { id: '3', name: 'Francês', nativeName: 'Français', code: 'fr' },
  { id: '4', name: 'Espanhol', nativeName: 'Español', code: 'es' },
  { id: '5', name: 'Kimbundu', nativeName: 'Kimbundu', code: 'kmb' },
  { id: '6', name: 'Lingala', nativeName: 'Lingála', code: 'ln' },
  { id: '7', name: 'Umbundu', nativeName: 'Umbundu', code: 'umb' },
  { id: '8', name: 'Mandarim', nativeName: '中文 (简体)', code: 'zh' },
  { id: '9', name: 'Russo', nativeName: 'Русский', code: 'ru' }
];

const baseTranslations = {
  qualitySeal: "Conteúdo Nacional Certificado",
  play: "ASSISTIR AGORA",
  info: "DETALHES",
  home: "Início",
  movies: "Filmes",
  series: "Séries",
  actorTrivia: "Estrelas",
  statistics: "Audiência",
  copyright: "© 2024 Welvicha On. O melhor de Angola.",
  searchPlaceholder: "Pesquisar filmes angolanos...",
  synopsis: "Sinopse",
  forum: "Fórum",
  myList: "Minha Lista",
  none: "Nenhum",
  backward: "Retroceder",
  forward: "Avançar",
  copied: "Copiado",
  copyLink: "Copiar Link",
  premiumBadge: "PREMIUM",
  newBadge: "NOVO",
  previewMode: "Modo de Visualização (Trailer)"
};

export const TRANSLATIONS: Record<string, any> = {
  pt: { ...baseTranslations },
  en: { 
    ...baseTranslations, 
    play: "WATCH NOW", info: "DETAILS", home: "Home", movies: "Movies", series: "Series", 
    actorTrivia: "Stars", statistics: "Audience", searchPlaceholder: "Search Angolan movies...", 
    myList: "My List", none: "None", backward: "Backward", forward: "Forward", 
    copied: "Copied", copyLink: "Copy Link", premiumBadge: "PREMIUM", newBadge: "NEW",
    previewMode: "Preview Mode (Trailer)"
  },
  zh: { 
    ...baseTranslations,
    qualitySeal: "认证的国家内容",
    play: "立即观看",
    info: "详情",
    home: "首页",
    movies: "电影",
    series: "剧集",
    actorTrivia: "明星",
    statistics: "观众",
    copyright: "© 2024 Welvicha On. 安哥拉最好的内容在这里。",
    searchPlaceholder: "搜索安哥拉电影...",
    synopsis: "大纲",
    forum: "论坛",
    myList: "我的列表",
    none: "无",
    backward: "后退",
    forward: "前进",
    copied: "已复制",
    copyLink: "复制链接",
    premiumBadge: "优质的",
    newBadge: "新的",
    previewMode: "预览模式 (预告片)"
  },
  ru: {
    ...baseTranslations,
    qualitySeal: "Сертифицированный национальный контент",
    play: "СМОТРЕТЬ СЕЙЧАС",
    info: "ДЕТАЛИ",
    home: "Главная",
    movies: "Фильмы",
    series: "Сериалы",
    actorTrivia: "Звезды",
    statistics: "Аудитория",
    copyright: "© 2024 Welvicha On. Лучшее из Анголы здесь.",
    searchPlaceholder: "Поиск ангольских фильмов...",
    synopsis: "Синопсис",
    forum: "Форум",
    myList: "Мой список",
    none: "Нет",
    backward: "Назад",
    forward: "Вперед",
    copied: "Скопировано",
    copyLink: "Копировать ссылку",
    premiumBadge: "ПРЕМИУМ",
    newBadge: "НОВИНКА",
    previewMode: "Режим предварительного просмотра (Трейлер)"
  },
  kmb: { ...baseTranslations, play: "TALA KINDALA", home: "Kimateka", movies: "Mixibi", actorTrivia: "Ibuidilu", searchPlaceholder: "Ihi ua mesena kutala?" },
  ln: { ...baseTranslations, play: "TALA SIKA OYO", home: "Ebandeli", movies: "Bafilme", searchPlaceholder: "Olukaka nini?" }
};

export const MOCK_CONTENT: MediaItem[] = [
  {
    id: 'f_contra_todos',
    title: 'Contra Todos',
    description: 'Ação visceral nas ruas de Luanda. Um marco do cinema contemporâneo angolano sobre redenção e justiça.',
    thumbnail: './input_file_1.png',
    heroImage: './input_file_1.png',
    category: 'Filmes',
    year: 2023,
    duration: '1h 52min',
    rating: '16+',
    type: 'movie',
    isNew: true,
    isPremium: true,
    trailerUrl: SAMPLE_TRAILER,
    subtitles: [
      { label: 'Português', src: '#', lang: 'pt' },
      { label: 'English', src: '#', lang: 'en' },
      { label: '中文', src: '#', lang: 'zh' },
      { label: 'Русский', src: '#', lang: 'ru' }
    ]
  },
  {
    id: 'f_mundos',
    title: 'Mundos',
    description: 'O encontro inusitado de dois mundos diferentes em Luanda. Uma história de amor que desafia barreiras sociais.',
    thumbnail: './input_file_2.png',
    heroImage: './input_file_2.png',
    category: 'Filmes',
    year: 2024,
    duration: '1h 45min',
    rating: '12+',
    type: 'movie',
    isNew: true,
    trailerUrl: SAMPLE_TRAILER,
    subtitles: [
      { label: 'Português', src: '#', lang: 'pt' },
      { label: '中文', src: '#', lang: 'zh' },
      { label: 'Русский', src: '#', lang: 'ru' }
    ]
  }
];
