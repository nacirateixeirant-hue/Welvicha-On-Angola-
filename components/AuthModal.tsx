
import React, { useState, useRef, useEffect } from 'react';
import { 
  X, Mail, Lock, User as UserIcon, Loader2, Calendar, 
  AlertTriangle, Camera, Phone, Plus, CheckCircle2, 
  Eye, EyeOff, MapPin, Globe, Briefcase, Users, Crown, Gift, ArrowRight
} from 'lucide-react';
import { AuthMode, User } from '../types';
import { ADMIN_CONFIG } from '../constants';
import Logo from './Logo';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLogin: (user: User) => void;
}

const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose, onLogin }) => {
  const [mode, setMode] = useState<AuthMode>('login');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [rememberedUser, setRememberedUser] = useState<User | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  // States do formulário
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [country, setCountry] = useState('Angola');
  const [city, setCity] = useState('');
  const [userCategory, setUserCategory] = useState<'associado' | 'cliente'>('cliente');
  const [plan, setPlan] = useState<'free' | 'premium'>('premium');
  const [avatar, setAvatar] = useState<string | undefined>(undefined);

  // Verificar se já existe uma sessão ou utilizador lembrado
  useEffect(() => {
    if (isOpen) {
      const saved = localStorage.getItem('welvicha_user');
      if (saved) {
        setRememberedUser(JSON.parse(saved));
      }
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setAvatar(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleQuickLogin = () => {
    if (rememberedUser) {
      setLoading(true);
      setTimeout(() => {
        onLogin(rememberedUser);
        setLoading(false);
        onClose();
      }, 800);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const usersDB = JSON.parse(localStorage.getItem('welvicha_database') || '[]');

    setTimeout(() => {
      if (mode === 'login') {
        if (email === ADMIN_CONFIG.email && password === 'admin123') {
           const adminUser: User = { ...ADMIN_CONFIG };
           onLogin(adminUser);
           onClose();
           return;
        }

        const foundUser = usersDB.find((u: any) => u.email === email && u.password === password);
        
        if (!foundUser) {
          setError("Dados incorretos ou conta inexistente. Verifique o seu e-mail e palavra-passe.");
          setLoading(false);
          return;
        }

        onLogin({
          name: foundUser.name,
          email: foundUser.email,
          avatar: foundUser.avatar,
          plan: foundUser.plan || 'free',
          country: foundUser.country,
          city: foundUser.city,
          userCategory: foundUser.userCategory,
          role: foundUser.role || 'user'
        });
        onClose();
      } else if (mode === 'register') {
        if (password !== confirmPassword) {
          setError("As palavras-passe não coincidem.");
          setLoading(false);
          return;
        }

        if (usersDB.some((u: any) => u.email === email) || email === ADMIN_CONFIG.email) {
          setError("Este e-mail já está vinculado a uma conta Welvicha.");
          setLoading(false);
          return;
        }

        const userData: User = { 
          name, 
          email, 
          avatar,
          plan,
          country,
          city,
          userCategory,
          role: 'user'
        };
        
        const persistenceUser = { 
          ...userData,
          password
        };
        
        usersDB.push(persistenceUser);
        localStorage.setItem('welvicha_database', JSON.stringify(usersDB));
        
        setSuccessMessage("Identidade Welvicha criada! A preparar o seu acesso...");
        setTimeout(() => {
          onLogin(userData);
          onClose();
        }, 2000);
      }
      setLoading(false);
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/95 backdrop-blur-2xl animate-in fade-in duration-500 overflow-hidden">
      <div className="relative w-full max-w-2xl bg-[#0a0514] rounded-[48px] shadow-3xl overflow-hidden border border-white/10 flex flex-col max-h-[95vh]">
        
        <div className="p-6 md:p-10 text-center border-b border-white/5 shrink-0 bg-gradient-to-b from-violet-600/15 to-transparent flex flex-col items-center">
          <button onClick={onClose} className="absolute top-6 right-8 text-white/20 hover:text-white p-2 transition-all hover:rotate-90">
            <X className="w-6 h-6" />
          </button>
          <Logo size="medium" className="mb-4" />
          <h2 className="text-white font-black uppercase text-xl md:text-2xl tracking-tighter italic">
            {mode === 'login' ? 'Portal de Acesso' : 'Registo Nacional'}
          </h2>
          <p className="text-violet-400 text-[9px] font-black uppercase tracking-[0.3em] mt-2 italic">A sua porta para o cinema de Angola</p>
        </div>

        <div className="flex-1 overflow-y-auto p-6 md:p-10 space-y-8 no-scrollbar">
          {error && (
            <div className="bg-red-500/10 border border-red-500/30 p-5 rounded-3xl flex items-start gap-4 animate-in shake">
              <AlertTriangle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
              <p className="text-red-200 text-xs font-bold">{error}</p>
            </div>
          )}

          {successMessage ? (
            <div className="text-center space-y-8 py-20">
               <div className="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center mx-auto shadow-[0_0_60px_rgba(34,197,94,0.3)] animate-bounce">
                  <CheckCircle2 className="w-12 h-12 text-white" />
               </div>
               <p className="text-white font-black uppercase text-lg tracking-tight">{successMessage}</p>
            </div>
          ) : (
            <>
              {mode === 'login' && rememberedUser && !email && (
                <div className="bg-white/5 rounded-[32px] p-8 border border-violet-500/20 text-center space-y-6 animate-in zoom-in-95">
                   <div className="relative w-24 h-24 mx-auto">
                      <div className="absolute inset-0 bg-violet-600 blur-2xl opacity-20 rounded-full animate-pulse" />
                      <div className="relative w-full h-full rounded-full border-4 border-violet-500 overflow-hidden shadow-2xl">
                        {rememberedUser.avatar ? <img src={rememberedUser.avatar} className="w-full h-full object-cover" /> : <div className="w-full h-full bg-violet-600 flex items-center justify-center text-3xl font-black text-white">{rememberedUser.name[0]}</div>}
                      </div>
                   </div>
                   <div>
                      <h3 className="text-white font-black uppercase text-lg">Olá, {rememberedUser.name.split(' ')[0]}!</h3>
                      <p className="text-white/40 text-[10px] font-black uppercase tracking-widest mt-1 italic">Sessão anterior detetada</p>
                   </div>
                   <button 
                    onClick={handleQuickLogin}
                    disabled={loading}
                    className="w-full bg-violet-600 py-5 rounded-2xl font-black uppercase text-[10px] tracking-[0.2em] text-white flex items-center justify-center gap-3 hover:bg-violet-700 transition-all shadow-xl"
                   >
                     {loading ? <Loader2 className="animate-spin w-4 h-4" /> : <>Continuar Sessão <ArrowRight className="w-4 h-4" /></>}
                   </button>
                   <button onClick={() => setRememberedUser(null)} className="text-[9px] font-black text-white/20 uppercase tracking-widest hover:text-white transition-colors">Usar outra conta</button>
                </div>
              )}

              {(!rememberedUser || mode === 'register' || (mode === 'login' && email)) && (
                <form id="auth-form" onSubmit={handleSubmit} className="space-y-8">
                  {mode === 'register' && (
                    <div className="flex flex-col items-center mb-4">
                      <div 
                        onClick={() => fileInputRef.current?.click()} 
                        className={`relative w-24 h-24 rounded-full border-2 border-dashed flex items-center justify-center cursor-pointer overflow-hidden transition-all duration-500 shadow-2xl ${avatar ? 'border-violet-500 scale-105' : 'bg-white/5 border-white/10 hover:border-violet-500/50'}`}
                      >
                        {avatar ? (
                          <img src={avatar} className="w-full h-full object-cover" alt="Avatar" />
                        ) : (
                          <Camera className="w-6 h-6 text-white/10" />
                        )}
                        <div className="absolute inset-0 bg-black/40 opacity-0 hover:opacity-100 transition-opacity flex items-center justify-center">
                           <Plus className="text-white w-5 h-5" />
                        </div>
                      </div>
                      <input 
                        type="file" 
                        ref={fileInputRef} 
                        hidden 
                        accept="image/jpeg, image/jpg, image/png, image/webp" 
                        onChange={handleFileChange} 
                      />
                      <p className="text-[9px] text-violet-400/50 font-black uppercase tracking-widest mt-3 italic">
                        Avatar (JPEG/PNG)
                      </p>
                    </div>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {mode === 'register' && (
                      <div className="relative group md:col-span-2">
                        <UserIcon className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20 group-focus-within:text-violet-500 transition-colors" />
                        <input 
                          required 
                          type="text" 
                          placeholder="Nome Completo" 
                          value={name} 
                          onChange={(e) => setName(e.target.value)} 
                          className="w-full bg-white/5 border border-white/5 rounded-2xl pl-14 pr-6 py-4 text-white outline-none focus:border-violet-500/50 text-sm font-bold transition-all focus:bg-white/10" 
                        />
                      </div>
                    )}

                    <div className={`relative group ${mode === 'login' ? 'md:col-span-2' : ''}`}>
                      <Mail className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20 group-focus-within:text-violet-500 transition-colors" />
                      <input 
                        required 
                        type="email" 
                        placeholder="E-mail" 
                        value={email} 
                        onChange={(e) => setEmail(e.target.value)} 
                        className="w-full bg-white/5 border border-white/5 rounded-2xl pl-14 pr-6 py-4 text-white outline-none focus:border-violet-500/50 text-sm font-bold transition-all focus:bg-white/10" 
                      />
                    </div>

                    {mode === 'register' && (
                      <>
                        <div className="relative group">
                          <Globe className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20 group-focus-within:text-violet-500 transition-colors" />
                          <input 
                            required 
                            type="text" 
                            placeholder="País" 
                            value={country} 
                            onChange={(e) => setCountry(e.target.value)} 
                            className="w-full bg-white/5 border border-white/5 rounded-2xl pl-14 pr-6 py-4 text-white outline-none focus:border-violet-500/50 text-sm font-bold transition-all focus:bg-white/10" 
                          />
                        </div>
                        <div className="relative group">
                          <MapPin className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20 group-focus-within:text-violet-500 transition-colors" />
                          <input 
                            required 
                            type="text" 
                            placeholder="Cidade" 
                            value={city} 
                            onChange={(e) => setCity(e.target.value)} 
                            className="w-full bg-white/5 border border-white/5 rounded-2xl pl-14 pr-6 py-4 text-white outline-none focus:border-violet-500/50 text-sm font-bold transition-all focus:bg-white/10" 
                          />
                        </div>
                      </>
                    )}

                    <div className="relative group">
                      <Lock className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20 group-focus-within:text-violet-500 transition-colors" />
                      <input 
                        required 
                        type={showPassword ? "text" : "password"} 
                        placeholder="Palavra-passe" 
                        value={password} 
                        onChange={(e) => setPassword(e.target.value)} 
                        className="w-full bg-white/5 border border-white/5 rounded-2xl pl-14 pr-14 py-4 text-white outline-none focus:border-violet-500/50 text-sm font-bold transition-all focus:bg-white/10" 
                      />
                      <button 
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-5 top-1/2 -translate-y-1/2 text-white/20 hover:text-white transition-colors p-1"
                      >
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>

                    {mode === 'register' ? (
                      <div className="relative group">
                        <Lock className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20 group-focus-within:text-violet-500 transition-colors" />
                        <input 
                          required 
                          type={showPassword ? "text" : "password"} 
                          placeholder="Confirmar" 
                          value={confirmPassword} 
                          onChange={(e) => setConfirmPassword(e.target.value)} 
                          className="w-full bg-white/5 border border-white/5 rounded-2xl pl-14 pr-14 py-4 text-white outline-none focus:border-violet-500/50 text-sm font-bold transition-all focus:bg-white/10" 
                        />
                      </div>
                    ) : null}
                  </div>

                  {mode === 'register' && (
                    <div className="space-y-6">
                       <div className="space-y-3">
                          <p className="text-[10px] font-black uppercase text-white/30 tracking-[0.2em] ml-2">Categoria de Conta</p>
                          <div className="grid grid-cols-2 gap-3">
                             <button 
                              type="button"
                              onClick={() => setUserCategory('cliente')}
                              className={`flex items-center gap-3 p-4 rounded-2xl border-2 transition-all ${userCategory === 'cliente' ? 'bg-violet-600/20 border-violet-500 text-white shadow-lg' : 'bg-white/5 border-white/5 text-white/40 hover:bg-white/10'}`}
                             >
                                <Users className={`w-5 h-5 ${userCategory === 'cliente' ? 'text-violet-400' : 'text-white/10'}`} />
                                <div className="text-left">
                                   <p className="text-[10px] font-black uppercase">Cliente</p>
                                   <p className="text-[8px] font-bold opacity-40">Espectador</p>
                                </div>
                             </button>
                             <button 
                              type="button"
                              onClick={() => setUserCategory('associado')}
                              className={`flex items-center gap-3 p-4 rounded-2xl border-2 transition-all ${userCategory === 'associado' ? 'bg-violet-600/20 border-violet-500 text-white shadow-lg' : 'bg-white/5 border-white/5 text-white/40 hover:bg-white/10'}`}
                             >
                                <Briefcase className={`w-5 h-5 ${userCategory === 'associado' ? 'text-violet-400' : 'text-white/10'}`} />
                                <div className="text-left">
                                   <p className="text-[10px] font-black uppercase">Associado</p>
                                   <p className="text-[8px] font-bold opacity-40">Parceiro</p>
                                </div>
                             </button>
                          </div>
                       </div>

                       <div className="space-y-3">
                          <p className="text-[10px] font-black uppercase text-white/30 tracking-[0.2em] ml-2">Tipo de Experiência</p>
                          <div className="grid grid-cols-2 gap-3">
                             <button 
                              type="button"
                              onClick={() => setPlan('free')}
                              className={`flex items-center gap-3 p-4 rounded-2xl border-2 transition-all ${plan === 'free' ? 'bg-white/10 border-white/40 text-white shadow-lg' : 'bg-white/5 border-white/5 text-white/40 hover:bg-white/10'}`}
                             >
                                <Gift className={`w-5 h-5 ${plan === 'free' ? 'text-white' : 'text-white/10'}`} />
                                <div className="text-left">
                                   <p className="text-[10px] font-black uppercase">Grátis</p>
                                   <p className="text-[8px] font-bold opacity-40">Conteúdo Base</p>
                                </div>
                             </button>
                             <button 
                              type="button"
                              onClick={() => setPlan('premium')}
                              className={`flex items-center gap-3 p-4 rounded-2xl border-2 transition-all ${plan === 'premium' ? 'bg-amber-500/20 border-amber-500 text-white shadow-lg' : 'bg-white/5 border-white/5 text-white/40 hover:bg-white/10'}`}
                             >
                                <Crown className={`w-5 h-5 ${plan === 'premium' ? 'text-amber-500' : 'text-white/10'}`} />
                                <div className="text-left">
                                   <p className="text-[10px] font-black uppercase text-amber-500">Premium</p>
                                   <p className="text-[8px] font-bold opacity-40">VIP & 4K</p>
                                </div>
                             </button>
                          </div>
                       </div>
                    </div>
                  )}
                </form>
              )}
            </>
          )}
        </div>

        <div className="p-8 border-t border-white/5 bg-gradient-to-t from-violet-600/15 to-transparent shrink-0">
          {!successMessage && (!rememberedUser || mode === 'register' || email) && (
            <>
              <button 
                form="auth-form" 
                disabled={loading} 
                className="w-full bg-violet-600 py-5 rounded-[24px] font-black uppercase tracking-[0.25em] text-white shadow-2xl hover:bg-violet-700 transition-all active:scale-95 disabled:opacity-50 text-[11px] flex items-center justify-center gap-2"
              >
                {loading ? <Loader2 className="animate-spin w-5 h-5" /> : (mode === 'login' ? 'Validar Acesso' : 'Finalizar Inscrição')}
              </button>
              
              <div className="flex flex-col gap-4 mt-6">
                <button 
                  onClick={() => {
                    setMode(mode === 'login' ? 'register' : 'login');
                    setError(null);
                    setRememberedUser(null);
                  }} 
                  className="w-full text-center text-[10px] text-white/40 font-black uppercase tracking-widest hover:text-white transition-colors"
                >
                  {mode === 'login' ? 'Não tem acesso? Crie a sua conta' : 'Já faz parte da Welvicha? Inicie Sessão'}
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default AuthModal;
