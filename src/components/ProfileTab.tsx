import React from 'react';
import { 
  User, MapPin, Zap, Leaf, Award, ShieldCheck, ChevronRight, 
  Settings, HelpCircle, Wallet, Edit3, Lock, Rocket, Sun, Users, Landmark, LogOut 
} from 'lucide-react';
import { Car } from '@phosphor-icons/react';
import { USER_PROFILE } from '../data';

interface ProfileTabProps {
  ecoPoints: number;
  streakDays: number;
  showToast: (msg: string, type: 'success' | 'info' | 'error') => void;
}

export default function ProfileTab({ ecoPoints, streakDays, showToast }: ProfileTabProps) {
  // Achievements (unlocked & locked lists)
  const achievements = [
    { id: 'pioneer', title: 'Pionero', icon: <Rocket className="w-5 h-5 text-warning" />, desc: 'De las primeras 100 rutas', unlocked: true },
    { id: 'morning', title: 'Madrugador', icon: <Sun className="w-5 h-5 text-primary" />, desc: 'Viaje antes de las 7 AM', unlocked: true },
    { id: 'partner', title: 'Socio confiable', icon: <Users className="w-5 h-5 text-emerald-600" />, desc: '10 viajes con match idóneo', unlocked: true },
    { id: 'century', title: '100 viajes', icon: <Lock className="w-5 h-5 text-slate-400" />, desc: 'Completar 100 viajes compartidos', unlocked: false },
    { id: 'night', title: 'Nocturno', icon: <Lock className="w-5 h-5 text-slate-400" />, desc: 'Viaje después de las 10 PM', unlocked: false },
    { id: 'ecoking', title: 'Eco-King', icon: <Lock className="w-5 h-5 text-slate-400" />, desc: 'Reducir 100kg CO2 totales', unlocked: false }
  ];

  return (
    <div className="space-y-6 animate-fade-in text-neutral-900 pb-2 w-full min-w-0 max-w-full overflow-x-hidden lg:max-w-none mx-auto">
      {/* 1. Header de Perfil */}
      <section className="flex flex-col items-center text-center space-y-3 py-3 lg:flex-row lg:text-left lg:items-start lg:gap-8 lg:bg-white lg:rounded-2xl lg:p-6 lg:border lg:border-slate-100 lg:shadow-sm">
        <div className="relative">
          {/* Neon-like border contour representing active positive ecosystem status */}
          <div className="w-28 h-28 rounded-full p-1 bg-gradient-to-tr from-secondary to-primary-container shadow-md">
            <img 
              src={USER_PROFILE.avatar} 
              alt={USER_PROFILE.fullName} 
              className="w-full h-full rounded-full object-cover border-4 border-white"
            />
          </div>
          <div className="absolute -bottom-1 -right-1 bg-secondary text-white rounded-full p-1.5 border-2 border-white flex items-center justify-center shadow-md">
            <ShieldCheck className="w-4.5 h-4.5" />
          </div>
        </div>

        <div>
          <h2 className="text-xl font-bold text-neutral-950 leading-tight">{USER_PROFILE.fullName}</h2>
          <div className="flex items-center justify-center lg:justify-start space-x-1 text-neutral-600 mt-1">
            <MapPin className="w-4 h-4 text-primary" />
            <span className="text-xs font-semibold">{USER_PROFILE.location}</span>
          </div>

          <div className="mt-3 inline-flex items-center px-4 py-1.5 bg-secondary-container text-on-secondary-container rounded-full text-xs font-bold shadow-2xs border border-secondary/25">
            <Award className="w-3.5 h-3.5 mr-1 text-secondary" />
            <span>Nivel Oro / Guardián</span>
          </div>
        </div>
      </section>

      {/* 2. Panel de Estatus Gamificado (Real-time pts & streak) */}
      <section className="bg-white rounded-2xl shadow-sm p-4 space-y-4 border border-slate-100">
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-primary-50 rounded-xl p-3.5 flex flex-col items-center text-center border border-primary-100">
            <Leaf className="w-5 h-5 text-primary fill-primary mb-1" />
            <span className="text-lg font-bold font-mono text-primary-900 leading-none">{ecoPoints}</span>
            <span className="text-[9px] text-primary-700 uppercase tracking-wider font-extrabold mt-1.5">EcoPuntos</span>
          </div>

          <div className="bg-secondary-container/20 rounded-xl p-3.5 flex flex-col items-center text-center border border-secondary-container/30">
            <Zap className="w-5 h-5 text-secondary fill-secondary mb-1" />
            <span className="text-lg font-bold font-mono text-secondary leading-none">{streakDays}</span>
            <span className="text-[9px] text-secondary uppercase tracking-wider font-extrabold mt-1.5">Racha verde</span>
          </div>
        </div>

        {/* Progress bar to next range */}
        <div className="space-y-2 pt-2 border-t border-slate-100">
          <div className="flex justify-between items-end text-xs font-semibold">
            <div className="flex flex-col">
              <span className="text-[10px] text-neutral-600 font-bold leading-none uppercase">Siguiente rango</span>
              <span className="font-bold text-neutral-900 mt-1">{USER_PROFILE.nextLevel}</span>
            </div>
            <span className="text-secondary font-bold">85% completado</span>
          </div>
          <div className="h-3 w-full bg-slate-100 rounded-full overflow-hidden relative border border-slate-200">
            <div 
              className="h-full bg-secondary rounded-full relative overflow-hidden" 
              style={{ width: '85%' }}
            >
              <div className="absolute inset-0 progress-shimmer opacity-35"></div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Sección de Impacto Ambiental (Bento Grid layout) */}
      <div className="space-y-3">
        <div className="flex justify-between items-center px-1">
          <h3 className="text-sm font-bold text-neutral-950">Tu impacto sustentable</h3>
          <Leaf className="w-4.5 h-4.5 text-secondary" />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="bg-white rounded-2xl shadow-sm p-4 border border-slate-100 flex flex-col justify-between min-h-[100px] transition-transform duration-300 hover:scale-[1.01]">
            <span className="w-8 h-8 rounded-lg bg-primary-50 text-primary flex items-center justify-center font-bold text-xs shrink-0 border border-primary-100">
              CO₂
            </span>
            <div className="mt-3">
              <div className="text-xl font-bold text-neutral-950 font-mono">12.5 <span className="text-xs font-bold text-neutral-600">kg</span></div>
              <div className="text-[10px] text-neutral-600 font-bold leading-none mt-1 uppercase">CO₂ evitado</div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-sm p-4 border border-slate-100 flex flex-col justify-between min-h-[100px] transition-transform duration-300 hover:scale-[1.01]">
            <span className="w-8 h-8 rounded-lg bg-secondary-container/30 text-secondary flex items-center justify-center shrink-0 border border-secondary-container/20">
              <Car weight="fill" className="w-4 h-4" />
            </span>
            <div className="mt-3">
              <div className="text-xl font-bold text-neutral-950 font-mono">124</div>
              <div className="text-[10px] text-neutral-600 font-bold leading-none mt-1 uppercase">Viajes compartidos</div>
            </div>
          </div>

          {/* Full-width money saving card */}
          <div className="col-span-2 bg-gradient-to-br from-primary-container to-primary-900 rounded-2xl shadow-sm p-4 text-white relative overflow-hidden">
            <div className="relative z-10 space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-xs opacity-90 font-medium">Ahorro estimado total</span>
                <Landmark className="w-4 h-4 text-white/80" />
              </div>
              <div className="text-2xl font-black font-mono">${USER_PROFILE.totalSavings.toFixed(2)}</div>
              <p className="text-[9px] opacity-75 font-semibold">Basado en promedio de gastos de combustibles divididos.</p>
            </div>
            
            {/* Subtle giant overlay background vector */}
            <div className="absolute top-1/2 right-4 -translate-y-1/2 opacity-10">
              <Wallet className="w-24 h-24 text-white" />
            </div>
          </div>
        </div>
      </div>

      {/* 4. Trophies room (Logros) */}
      <section className="space-y-3">
        <h3 className="text-sm font-bold text-neutral-950 px-1">Tus logros y emblemas</h3>
        
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-2.5">
          {achievements.map((ach) => (
            <div 
              key={ach.id}
              onClick={() => showToast(`Emblema "${ach.title}": ${ach.desc}`, 'info')}
              className={`border rounded-xl p-3 flex flex-col items-center text-center shadow-3xs cursor-pointer transition-all duration-300 hover:scale-[1.02] ${
                ach.unlocked 
                  ? 'bg-white border-slate-150' 
                  : 'bg-slate-50 border-dashed border-slate-200 opacity-60'
              }`}
            >
              <div className={`w-10 h-10 rounded-full flex items-center justify-center mb-2 ${
                ach.unlocked 
                  ? 'bg-slate-50 border border-slate-100 shadow-3xs' 
                  : 'bg-slate-100'
              }`}>
                {ach.icon}
              </div>
              <span className={`text-[10px] font-extrabold leading-tight ${ach.unlocked ? 'text-neutral-900' : 'text-neutral-500'}`}>
                {ach.title}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Acciones de Configuración de Cuenta */}
      <section className="space-y-2.5 lg:grid lg:grid-cols-2 lg:gap-3 lg:space-y-0">
        <button 
          onClick={() => showToast('¡Próximamente admitiremos edición de nombres y avatares!', 'info')}
          className="w-full bg-primary text-white h-12 rounded-xl text-xs font-bold flex items-center justify-between px-4 active:scale-98 transition-all shadow-sm hover:bg-primary-700"
        >
          <div className="flex items-center gap-2">
            <Edit3 className="w-4 h-4" />
            <span>Editar perfil</span>
          </div>
          <ChevronRight className="w-4 h-4" />
        </button>

        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden lg:col-span-2">
          <button 
            onClick={() => showToast('¡Aquí administrarás los datos de tu Corolla o Kia Rio!', 'info')}
            className="w-full h-12 flex items-center justify-between px-4 hover:bg-slate-50 text-slate-800 text-xs font-semibold border-b border-slate-100 transition-colors"
          >
            <div className="flex items-center gap-2.5">
              <Car weight="fill" className="w-4 h-4 text-neutral-600" />
              <span>Configuración de vehículo</span>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-400" />
          </button>

          <button 
            onClick={() => showToast('Administra las recargas de saldo de tu billetera.', 'info')}
            className="w-full h-12 flex items-center justify-between px-4 hover:bg-slate-50 text-slate-800 text-xs font-semibold border-b border-slate-100 transition-colors"
          >
            <div className="flex items-center gap-2.5">
              <Wallet className="w-4 w-4 text-neutral-600" />
              <span>Billetera</span>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-400" />
          </button>

          <button 
            onClick={() => showToast('Soporte técnico y respuestas a dudas frecuentes de cobro.', 'info')}
            className="w-full h-12 flex items-center justify-between px-4 hover:bg-slate-50 text-slate-800 text-xs font-semibold transition-colors"
          >
            <div className="flex items-center gap-2.5">
              <HelpCircle className="w-4 h-4 text-neutral-600" />
              <span>Centro de ayuda</span>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-400" />
          </button>
        </div>

        <button 
          onClick={() => showToast('Has cerrado tu sesión de forma segura y volverás en un santiamén.', 'info')}
          className="w-full h-11 flex items-center justify-center text-error font-bold text-xs hover:bg-red-50 rounded-xl transition-all lg:col-span-2"
        >
          <LogOut className="w-4 h-4 mr-1" />
          <span>Cerrar sesión</span>
        </button>
      </section>
    </div>
  );
}
