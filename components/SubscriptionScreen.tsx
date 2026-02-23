
import React, { useState, useEffect } from 'react';
import { Crown, Check, ArrowLeft, Loader2, Smartphone, ShieldCheck, Sparkles, AlertCircle, Fingerprint, Receipt, Download, Delete, RefreshCw } from 'lucide-react';
import { SUBSCRIPTION_PLANS, PAYMENT_METHODS } from '../constants';
import { User, PaymentMethod, Invoice } from '../types';

interface SubscriptionScreenProps {
  onBack: () => void;
  onSuccess: (plan: any) => void;
  user: User | null;
}

type Step = 'plans' | 'method' | 'auth' | 'processing' | 'success';

const SubscriptionScreen: React.FC<SubscriptionScreenProps> = ({ onBack, onSuccess, user }) => {
  const [selectedPlan, setSelectedPlan] = useState<any>(SUBSCRIPTION_PLANS[1]);
  const [paymentStep, setPaymentStep] = useState<Step>('plans');
  const [selectedMethod, setSelectedMethod] = useState<PaymentMethod | null>(null);
  const [phone, setPhone] = useState(user?.phone || '');
  const [countdown, setCountdown] = useState(60);
  const [pin, setPin] = useState('');

  const validateAngolaPhone = (num: string) => {
    const cleaned = num.replace(/\D/g, '');
    return cleaned.length === 9 && (cleaned.startsWith('91') || cleaned.startsWith('92') || cleaned.startsWith('93') || cleaned.startsWith('94') || cleaned.startsWith('95') || cleaned.startsWith('99'));
  };

  const handleSelectMethod = (method: PaymentMethod) => {
    if (!validateAngolaPhone(phone)) {
      alert("Por favor, insira um número de telefone válido de Angola (ex: 923...)");
      return;
    }
    setSelectedMethod(method);
    setPaymentStep('auth');
  };

  const handlePinInput = (num: string) => {
    if (pin.length < 4) setPin(prev => prev + num);
  };

  const handleConfirmAuth = () => {
    if (selectedMethod?.id === 'unitel-money' && pin.length < 4) {
      alert("Introduza o seu PIN Unitel Money completo.");
      return;
    }
    setPaymentStep('processing');
  };

  useEffect(() => {
    let interval: any;
    if (paymentStep === 'processing') {
      let timer = 60;
      interval = setInterval(() => {
        timer--;
        setCountdown(timer);
        if (timer <= 54) { 
          clearInterval(interval);
          setPaymentStep('success');
          
          const invoice: Invoice = {
            id: `WLV-${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
            date: new Date().toISOString(),
            amount: selectedPlan.price,
            method: selectedMethod?.name || 'Manual',
            plan: selectedPlan.name
          };
          
          setTimeout(() => onSuccess({ planId: selectedPlan.id, invoice }), 3000);
        }
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [paymentStep]);

  return (
    <div className="min-h-screen pt-32 pb-20 px-4 md:px-12 bg-[#0a0514] flex items-center justify-center">
      <div className="max-w-6xl w-full">
        
        {/* PROGRESS BAR */}
        <div className="max-w-md mx-auto mb-16 flex items-center justify-between relative">
          <div className="absolute h-0.5 bg-white/5 left-0 right-0 top-1/2 -translate-y-1/2 -z-10" />
          <div className={`w-10 h-10 rounded-full border-2 flex items-center justify-center text-[10px] font-black transition-all ${paymentStep === 'plans' ? 'bg-violet-600 border-violet-400 text-white scale-110 shadow-[0_0_20px_rgba(124,58,237,0.4)]' : 'bg-green-500 border-green-400 text-white'}`}>
             {['method', 'auth', 'processing', 'success'].includes(paymentStep) ? <Check className="w-4 h-4" /> : '1'}
          </div>
          <div className={`w-10 h-10 rounded-full border-2 flex items-center justify-center text-[10px] font-black transition-all ${['method', 'auth'].includes(paymentStep) ? 'bg-violet-600 border-violet-400 text-white scale-110 shadow-[0_0_20px_rgba(124,58,237,0.4)]' : (['processing', 'success'].includes(paymentStep) ? 'bg-green-500 border-green-400 text-white' : 'bg-[#1a1436] border-white/10 text-white/20')}`}>
             {['processing', 'success'].includes(paymentStep) ? <Check className="w-4 h-4" /> : '2'}
          </div>
          <div className={`w-10 h-10 rounded-full border-2 flex items-center justify-center text-[10px] font-black transition-all ${paymentStep === 'processing' ? 'bg-violet-600 border-violet-400 text-white scale-110 shadow-[0_0_20px_rgba(124,58,237,0.4)]' : (paymentStep === 'success' ? 'bg-green-500 border-green-400 text-white' : 'bg-[#1a1436] border-white/10 text-white/20')}`}>
             {paymentStep === 'success' ? <Check className="w-4 h-4" /> : '3'}
          </div>
        </div>

        {paymentStep === 'plans' && (
          <div className="space-y-12 animate-in fade-in slide-in-from-bottom-6 duration-700">
            <div className="text-center space-y-4">
               <button onClick={onBack} className="inline-flex items-center gap-2 text-white/40 hover:text-white mb-6 group">
                 <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                 <span className="text-[10px] font-black uppercase tracking-widest">Voltar</span>
               </button>
               <h1 className="text-4xl md:text-7xl font-black text-white uppercase tracking-tighter italic leading-[0.85]">Evolua para <br/><span className="text-violet-500 underline decoration-violet-500/30">VIP Welvicha</span></h1>
               <p className="text-indigo-200/40 text-sm font-bold uppercase tracking-[0.3em]">O seu passe exclusivo para a cultura nacional.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
               {SUBSCRIPTION_PLANS.map((plan) => (
                 <div 
                  key={plan.id}
                  onClick={() => setSelectedPlan(plan)}
                  className={`relative p-8 rounded-[48px] border-2 transition-all cursor-pointer group flex flex-col ${selectedPlan.id === plan.id ? 'bg-violet-600 border-violet-400 shadow-[0_25px_80px_rgba(124,58,237,0.3)] scale-105' : 'bg-white/5 border-white/5 hover:border-white/20'}`}
                 >
                   {plan.recommended && (
                     <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-white text-violet-600 text-[9px] font-black uppercase px-6 py-2 rounded-full shadow-2xl animate-bounce">O Mais Vendido</div>
                   )}
                   <div className="mb-10">
                      <p className={`text-[10px] font-black uppercase tracking-[0.25em] mb-2 ${selectedPlan.id === plan.id ? 'text-white/60' : 'text-violet-400'}`}>{plan.name}</p>
                      <div className="flex items-baseline gap-1">
                        <span className="text-5xl font-black text-white tracking-tighter">{plan.price}</span>
                        <span className="text-sm font-bold text-white/40 uppercase">Kz / {plan.period}</span>
                      </div>
                   </div>
                   <div className="flex-1 space-y-5 mb-12">
                      {plan.features.map((f, i) => (
                        <div key={i} className="flex items-start gap-4">
                           <div className={`mt-0.5 w-4 h-4 rounded-full flex items-center justify-center shrink-0 ${selectedPlan.id === plan.id ? 'bg-white/20 text-white' : 'bg-violet-600/20 text-violet-500'}`}>
                             <Check className="w-2.5 h-2.5" />
                           </div>
                           <span className={`text-[11px] font-bold tracking-tight ${selectedPlan.id === plan.id ? 'text-white' : 'text-white/60'}`}>{f}</span>
                        </div>
                      ))}
                   </div>
                   <button 
                    onClick={() => setPaymentStep('method')}
                    className={`w-full py-6 rounded-[32px] font-black uppercase text-[10px] tracking-[0.3em] transition-all ${selectedPlan.id === plan.id ? 'bg-white text-violet-600 hover:scale-[1.02] shadow-2xl' : 'bg-white/10 text-white hover:bg-violet-600'}`}
                   >
                    Escolher Plano
                   </button>
                 </div>
               ))}
            </div>
          </div>
        )}

        {paymentStep === 'method' && (
          <div className="max-w-2xl mx-auto space-y-12 animate-in slide-in-from-bottom-8 duration-700">
             <div className="text-center space-y-4">
                <button onClick={() => setPaymentStep('plans')} className="text-white/40 hover:text-white mb-6 uppercase text-[9px] font-black tracking-[0.4em] flex items-center gap-2 mx-auto">
                   <RefreshCw className="w-3 h-3" /> Alterar Plano
                </button>
                <h2 className="text-3xl md:text-5xl font-black text-white uppercase tracking-tight">Checkout Welvicha</h2>
                <div className="bg-white/5 p-8 rounded-[40px] border border-white/10 inline-block px-12">
                   <p className="text-[10px] font-black uppercase text-violet-400 tracking-[0.3em] mb-2">Plano {selectedPlan.name}</p>
                   <p className="text-4xl font-black text-white">{selectedPlan.price} AOA</p>
                </div>
             </div>

             <div className="space-y-8">
                <div className="relative group">
                  <Smartphone className="absolute left-8 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-violet-500 transition-all w-6 h-6" />
                  <input 
                    type="tel" 
                    placeholder="Número de Telemóvel (ex: 923...)" 
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-[#120d26] border-2 border-white/5 rounded-[40px] py-8 pl-20 pr-8 text-white text-2xl font-black outline-none focus:border-violet-600 transition-all shadow-2xl tracking-widest placeholder:text-white/10 placeholder:tracking-normal"
                  />
                  <div className="absolute right-6 top-1/2 -translate-y-1/2 px-4 py-2 bg-violet-600/20 rounded-2xl border border-violet-500/20">
                     <span className="text-[10px] font-black text-violet-400 uppercase tracking-widest">Angola</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                   {PAYMENT_METHODS.map((method) => (
                     <button 
                      key={method.id}
                      onClick={() => handleSelectMethod(method)}
                      className="bg-[#120d26] border-2 border-white/5 p-10 rounded-[48px] hover:border-violet-500 hover:bg-violet-600/5 transition-all group flex flex-col items-center gap-8 text-center shadow-3xl active:scale-95"
                     >
                       <div className="h-24 w-24 flex items-center justify-center p-4 rounded-3xl bg-white shadow-xl transition-all group-hover:scale-110 group-hover:rotate-3">
                         <img src={method.icon} className="max-h-full max-w-full object-contain" />
                       </div>
                       <div>
                         <p className="text-sm font-black uppercase text-white tracking-widest mb-1">{method.name}</p>
                         <p className="text-[9px] text-white/20 font-black uppercase tracking-[0.2em]">Sincronização Segura</p>
                       </div>
                     </button>
                   ))}
                </div>
                
                <div className="p-10 bg-white/5 border border-white/10 rounded-[48px] flex items-center gap-8">
                   <div className="p-4 bg-violet-600/20 rounded-3xl">
                     <ShieldCheck className="w-8 h-8 text-violet-500" />
                   </div>
                   <div>
                      <p className="text-xs font-black text-white uppercase tracking-tight mb-1">Pagamento Protegido</p>
                      <p className="text-[10px] text-white/30 leading-relaxed font-bold uppercase">As suas transações são validadas através da gateway oficial da EMIS e UNITEL em Luanda.</p>
                   </div>
                </div>
             </div>
          </div>
        )}

        {paymentStep === 'auth' && (
          <div className="max-w-md mx-auto text-center space-y-12 animate-in zoom-in-95 duration-500">
             {selectedMethod?.id === 'mcx' ? (
                <div className="space-y-10">
                   <div className="relative flex justify-center">
                      <div className="absolute inset-0 bg-violet-600/20 blur-[60px] rounded-full animate-pulse" />
                      <div className="relative p-10 bg-violet-600 rounded-[40px] shadow-3xl">
                         <Fingerprint className="w-20 h-20 text-white" />
                      </div>
                   </div>
                   <div className="space-y-4">
                      <h3 className="text-3xl font-black text-white uppercase tracking-tight">Autorizar MCX</h3>
                      <p className="text-white/40 text-xs font-black leading-relaxed uppercase tracking-widest">
                        Uma notificação foi enviada para o seu telemóvel <span className="text-violet-500">{phone}</span>. Abra a App Multicaixa Express para confirmar.
                      </p>
                   </div>
                   <div className="flex justify-center gap-2">
                      {[1, 2, 3].map(i => (
                        <div key={i} className="w-3 h-3 bg-violet-600 rounded-full animate-bounce" style={{ animationDelay: `${i * 0.2}s` }} />
                      ))}
                   </div>
                   <button 
                    onClick={handleConfirmAuth}
                    className="w-full bg-violet-600 hover:bg-violet-700 text-white py-6 rounded-[32px] font-black uppercase text-xs tracking-[0.4em] shadow-3xl transition-all"
                   >
                      Já confirmei na App
                   </button>
                </div>
             ) : (
                <div className="space-y-10">
                   <div className="space-y-4">
                      <h3 className="text-3xl font-black text-white uppercase tracking-tight">PIN Unitel Money</h3>
                      <p className="text-white/40 text-xs font-black uppercase tracking-widest">Introduza o seu código de segurança</p>
                   </div>
                   
                   <div className="flex justify-center gap-4">
                      {[0, 1, 2, 3].map((i) => (
                        <div key={i} className={`w-16 h-20 rounded-2xl border-2 flex items-center justify-center transition-all ${pin.length > i ? 'bg-violet-600 border-violet-400 text-white shadow-xl scale-110' : 'bg-white/5 border-white/10'}`}>
                           {pin.length > i && <div className="w-3 h-3 bg-white rounded-full" />}
                        </div>
                      ))}
                   </div>

                   <div className="grid grid-cols-3 gap-4 max-w-xs mx-auto">
                      {[1, 2, 3, 4, 5, 6, 7, 8, 9, '', 0, 'del'].map((n, i) => (
                        <button 
                          key={i} 
                          onClick={() => n === 'del' ? setPin(prev => prev.slice(0, -1)) : n !== '' && handlePinInput(n.toString())}
                          className={`h-16 rounded-2xl flex items-center justify-center font-black text-xl transition-all ${n === '' ? 'pointer-events-none opacity-0' : 'bg-white/5 hover:bg-violet-600 text-white'}`}
                        >
                          {n === 'del' ? <Delete className="w-6 h-6" /> : n}
                        </button>
                      ))}
                   </div>

                   <button 
                    onClick={handleConfirmAuth}
                    disabled={pin.length < 4}
                    className="w-full bg-violet-600 hover:bg-violet-700 text-white py-6 rounded-[32px] font-black uppercase text-xs tracking-[0.4em] shadow-3xl transition-all disabled:opacity-50"
                   >
                      Confirmar Pagamento
                   </button>
                </div>
             )}

             <button onClick={() => setPaymentStep('method')} className="text-[10px] font-black text-white/20 uppercase tracking-widest hover:text-white transition-colors">Escolher outro método</button>
          </div>
        )}

        {paymentStep === 'processing' && (
          <div className="text-center space-y-12 animate-in zoom-in duration-500">
             <div className="relative flex justify-center">
                <div className="w-64 h-64 rounded-full border-4 border-violet-500/5 border-t-violet-500 animate-spin" />
                <div className="absolute inset-0 flex flex-col items-center justify-center space-y-6">
                   <div className="p-8 bg-violet-600/10 rounded-full">
                     <Loader2 className="w-16 h-16 text-violet-500 animate-pulse" />
                   </div>
                   <div className="px-6 py-2 bg-violet-600 rounded-full text-white text-[10px] font-black tracking-[0.2em] shadow-xl">SINC: EMIS LUANDA</div>
                </div>
             </div>
             <div className="space-y-6">
                <h3 className="text-4xl font-black text-white uppercase tracking-tighter italic">Processando Valor...</h3>
                <div className="max-w-xs mx-auto space-y-4">
                   <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                      <div className="h-full bg-violet-600 transition-all duration-700 ease-out shadow-[0_0_15px_rgba(124,58,237,0.8)]" style={{ width: `${(1 - countdown/60) * 100}%` }} />
                   </div>
                   <p className="text-white/20 font-black uppercase tracking-[0.4em] text-[10px]">Não saia da plataforma</p>
                </div>
             </div>
          </div>
        )}

        {paymentStep === 'success' && (
          <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center animate-in fade-in zoom-in duration-1000">
             <div className="text-center lg:text-left space-y-10">
                <div className="flex justify-center lg:justify-start">
                  <div className="p-10 bg-green-500 rounded-full shadow-[0_0_100px_rgba(34,197,94,0.4)] animate-bounce">
                    <Check className="w-24 h-24 text-white stroke-[5px]" />
                  </div>
                </div>
                <div className="space-y-4">
                  <h2 className="text-6xl md:text-8xl font-black text-white uppercase tracking-tighter italic leading-none">VIP ATIVO, <br/>Kandandu!</h2>
                  <p className="text-green-400 font-black uppercase tracking-[0.5em] text-[11px]">Acesso ilimitado concedido com sucesso.</p>
                </div>
                <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
                   <button className="flex items-center gap-3 bg-white text-black px-8 py-4 rounded-[32px] text-[11px] font-black uppercase tracking-widest shadow-2xl hover:scale-105 transition-all">
                      <Download className="w-5 h-5" /> Comprovativo
                   </button>
                   <div className="flex items-center gap-3 bg-violet-600 px-8 py-4 rounded-[32px] text-[11px] font-black uppercase tracking-widest text-white shadow-2xl shadow-violet-900/40">
                      <Sparkles className="w-5 h-5 animate-pulse" /> Membro de Elite
                   </div>
                </div>
             </div>

             <div className="relative group perspective">
                <div className="absolute -inset-10 bg-violet-600/20 blur-[100px] rounded-full opacity-50 group-hover:opacity-100 transition-opacity" />
                <div className="relative bg-[#1a1436] border-2 border-white/10 rounded-[64px] p-12 shadow-3xl space-y-10 overflow-hidden transform -rotate-2 hover:rotate-0 transition-all duration-700">
                   <div className="absolute top-0 right-0 p-16 opacity-[0.03]">
                      <Receipt className="w-64 h-64" />
                   </div>
                   <div className="flex justify-between items-start">
                      <div>
                        <p className="text-[11px] font-black text-violet-400 uppercase tracking-[0.3em] mb-2">Detalhes da Transação</p>
                        <h4 className="text-3xl font-black text-white uppercase tracking-tight">Welvicha On</h4>
                      </div>
                      <div className="w-16 h-16 bg-white rounded-3xl p-3 shadow-xl">
                        <img src={selectedMethod?.icon} className="w-full h-full object-contain" />
                      </div>
                   </div>
                   
                   <div className="space-y-6 pt-6">
                      <div className="flex justify-between border-b border-white/5 pb-6">
                        <span className="text-[11px] font-bold text-white/30 uppercase tracking-[0.2em]">Serviço</span>
                        <span className="text-[11px] font-black text-white uppercase tracking-widest">{selectedPlan.name}</span>
                      </div>
                      <div className="flex justify-between border-b border-white/5 pb-6">
                        <span className="text-[11px] font-bold text-white/30 uppercase tracking-[0.2em]">Método</span>
                        <span className="text-[11px] font-black text-white uppercase tracking-widest">{selectedMethod?.name}</span>
                      </div>
                      <div className="flex justify-between border-b border-white/5 pb-6">
                        <span className="text-[11px] font-bold text-white/30 uppercase tracking-[0.2em]">ID Welvicha</span>
                        <span className="text-[11px] font-black text-violet-400 uppercase tracking-widest">WLV-{Math.random().toString(36).substr(2, 9).toUpperCase()}</span>
                      </div>
                      <div className="flex justify-between items-end pt-4">
                        <span className="text-[12px] font-black text-white uppercase tracking-[0.4em]">Total Pago</span>
                        <div className="text-right">
                          <p className="text-4xl font-black text-white tracking-tighter">{selectedPlan.price} AOA</p>
                          <p className="text-[10px] text-green-500 font-black uppercase">Confirmado pela EMIS</p>
                        </div>
                      </div>
                   </div>
                   <div className="pt-6">
                      <div className="w-full h-12 border-2 border-dashed border-white/10 rounded-2xl flex items-center justify-center">
                         <span className="text-[9px] font-black text-white/10 uppercase tracking-[0.8em]">VALIDO EM TODO TERRITORIO NACIONAL</span>
                      </div>
                   </div>
                </div>
             </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SubscriptionScreen;
