import React, { useState } from 'react';
import { Award, Zap, Sparkles, Coffee, Gift, TreeDeciduous, Fuel, Heart, Percent, Eye } from 'lucide-react';
import { MOCK_REWARDS } from '../data';
import { Reward } from '../types';

interface RewardsTabProps {
  userPoints: number;
  onRedeemPoints: (points: number) => void;
  showToast: (msg: string, type: 'success' | 'info' | 'error') => void;
}

export default function RewardsTab({ userPoints, onRedeemPoints, showToast }: RewardsTabProps) {
  const [activeCategory, setActiveCategory] = useState<'todos' | 'transporte' | 'alimentos' | 'servicios' | 'eco'>('todos');
  const [selectedRewardDetail, setSelectedRewardDetail] = useState<Reward | null>(null);

  // Filter rewards list
  const filteredRewards = activeCategory === 'todos' 
    ? MOCK_REWARDS 
    : MOCK_REWARDS.filter(r => r.category === activeCategory);

  const getRewardIcon = (category: string) => {
    switch (category) {
      case 'transporte': return <Fuel className="w-5 h-5 text-primary" />;
      case 'alimentos': return <Coffee className="w-5 h-5 text-secondary" />;
      case 'eco': return <TreeDeciduous className="w-5 h-5 text-emerald-600" />;
      case 'servicios': return <Gift className="w-5 h-5 text-amber-600" />;
      default: return <Percent className="w-5 h-5 text-primary" />;
    }
  };

  const handleRedeem = (reward: Reward) => {
    if (userPoints < reward.pointsCost) {
      showToast(`Lo sentimos, necesitas ${reward.pointsCost} EcoPuntos para canjear este premio. ¡Sigue viajando sustentable!`, 'error');
      return;
    }

    onRedeemPoints(reward.pointsCost);
    showToast(`¡Canje exitoso! Disfruta tu "${reward.title}" provisto por ${reward.provider}.`, 'success');
  };

  return (
    <div className="space-y-5 animate-fade-in text-neutral-900 pb-2 w-full min-w-0 max-w-full overflow-x-hidden">
      {/* Balance Hero Box */}
      <section className="bg-gradient-to-tr from-primary-container to-primary shadow-md rounded-2xl p-5 lg:p-6 text-white relative overflow-hidden">
        <div className="absolute right-[-20%] top-[-20%] w-48 h-48 bg-white/10 rounded-full blur-2xl"></div>
        <div className="relative z-10 space-y-1.5">
          <p className="text-xs opacity-90 font-medium">Suma kilómetros ecológicos | Tu balance actual</p>
          <div className="flex items-baseline gap-1">
            <h2 className="text-3xl font-black font-mono tracking-tight">{userPoints}</h2>
            <span className="text-sm font-bold opacity-80">EcoPuntos</span>
          </div>
          <div className="inline-flex items-center gap-1 bg-white/10 px-3 py-1 rounded-full text-[10px] font-bold">
            <Sparkles className="w-3.5 h-3.5 fill-white text-white" />
            <span>+120 ganados esta semana</span>
          </div>
        </div>
      </section>

      {/* Featured Premium Reward (Destacados in Spanish) */}
      <section className="space-y-3">
        <div className="flex justify-between items-center px-1">
          <h3 className="text-base font-bold text-neutral-900">Destacados para canjear</h3>
          <span className="text-xs text-primary font-bold">Válido en tu país</span>
        </div>

        {/* Featured Card */}
        {MOCK_REWARDS.slice(0, 1).map((reward) => (
          <div 
            key={reward.id}
            className="group relative bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 border border-slate-100 lg:max-w-xl"
          >
            {/* Visual Header */}
            <div className="h-44 w-full relative bg-slate-100 flex items-center justify-center">
              <img 
                src={reward.image} 
                alt={reward.title} 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-103" 
              />
              <span className="absolute top-3 right-3 bg-secondary-container text-on-secondary-container text-[10px] font-black px-3 py-1 rounded-full shadow-md border border-secondary/20">
                RECOMENDADO
              </span>
            </div>

            {/* Description Body */}
            <div className="p-4 space-y-3">
              <div className="flex justify-between items-start gap-2">
                <div>
                  <h4 className="text-sm font-bold text-neutral-950 leading-tight group-hover:text-primary transition-colors">
                    {reward.title}
                  </h4>
                  <p className="text-[10px] text-neutral-600 mt-1 font-bold">Proveedor: {reward.provider}</p>
                </div>
                <div className="text-right shrink-0">
                  <span className="text-base font-black text-primary font-mono">{reward.pointsCost}</span>
                  <p className="text-[9px] text-neutral-600 font-bold uppercase leading-none">pts</p>
                </div>
              </div>

              <p className="text-xs text-neutral-600 leading-snug">
                {reward.description}
              </p>

              <button 
                onClick={() => handleRedeem(reward)}
                className={`w-full h-11 bg-primary text-white font-bold rounded-xl text-xs flex items-center justify-center gap-1 transition-transform active:scale-95 shadow-sm hover:bg-primary-700 ${
                  userPoints < reward.pointsCost ? 'opacity-80' : ''
                }`}
              >
                <span>Canjear recompensa</span>
                <Sparkles className="w-3.5 h-3.5 fill-white" />
              </button>
            </div>
          </div>
        ))}
      </section>

      {/* Category selector chips */}
      <section className="space-y-3">
        <h3 className="text-xs font-extrabold uppercase text-neutral-600 px-1 tracking-wide">Filtrar por categoría</h3>
        
        <div className="flex gap-2 overflow-x-auto pb-1 -mx-3 px-3 sm:-mx-4 sm:px-4 lg:mx-0 lg:px-0 hide-scrollbar lg:flex-wrap lg:overflow-visible">
          {(['todos', 'transporte', 'alimentos', 'servicios', 'eco'] as const).map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all shrink-0 shadow-3xs ${
                activeCategory === cat 
                  ? 'bg-primary text-white border border-primary-500' 
                  : 'bg-white text-neutral-700 border border-slate-200'
              }`}
            >
              {cat.charAt(0).toUpperCase() + cat.slice(1)}
            </button>
          ))}
        </div>
      </section>

      {/* Dynamic rewards list Grid */}
      <section className="space-y-3">
        <div className="flex justify-between items-center px-1">
          <h3 className="text-sm font-bold text-neutral-900">Más opciones de recompensa</h3>
          <span className="text-xs text-neutral-600">{filteredRewards.length} resultados</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {filteredRewards.map((reward) => (
            <div 
              key={reward.id}
              className="bg-white rounded-2xl p-4 shadow-3xs border border-slate-100 flex flex-col sm:flex-row gap-3.5 sm:items-center relative min-h-[120px]"
            >
              {/* Category visual badge placeholder */}
              <div className="w-16 h-16 rounded-xl bg-slate-50 flex items-center justify-center shrink-0 border border-slate-200">
                {getRewardIcon(reward.category)}
              </div>

              {/* Data body */}
              <div className="flex-1 min-w-0 pr-12 space-y-1">
                <h5 className="text-xs font-bold text-neutral-950 truncate leading-tight">{reward.title}</h5>
                <p className="text-[10px] text-neutral-600 truncate">Socio: {reward.provider}</p>
                <div className="flex items-center gap-1">
                  <Award className="w-3.5 h-3.5 text-secondary" />
                  <span className="text-xs font-extrabold text-secondary font-mono leading-none">{reward.pointsCost} EcoPts</span>
                </div>
              </div>

              {/* Action swap floating button on the right */}
              <button 
                onClick={() => handleRedeem(reward)}
                className={`sm:absolute sm:right-4 sm:top-1/2 sm:-translate-y-1/2 mt-2 sm:mt-0 w-full sm:w-auto bg-primary-50 text-primary hover:bg-primary-100 px-4 py-2 rounded-xl text-xs font-black transition-transform active:scale-95 shadow-3xs ${
                  userPoints < reward.pointsCost ? 'opacity-85' : ''
                }`}
              >
                Canjear
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
