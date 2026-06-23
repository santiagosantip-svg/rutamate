import React, { useState } from 'react';
import { Search, Car, Leaf, Zap, Award, PlusCircle, ArrowRight, Check, X, ShieldCheck } from 'lucide-react';
import { Trophy } from '@phosphor-icons/react';
import { USER_PROFILE, MOCK_CHALLENGES, getCoordsForLocation } from '../data';
import { Challenge, Trip } from '../types';
import LocationAutocomplete from './LocationAutocomplete';
import DateTimePicker from './DateTimePicker';

interface Coords {
  lat: number;
  lng: number;
}

interface HomeTabProps {
  ecoPoints: number;
  streakDays: number;
  challenges: Challenge[];
  onSearchClick: () => void;
  onPublishRide: (newTrip: Partial<Trip>) => void;
  showToast: (msg: string, type: 'success' | 'info' | 'error') => void;
}

export default function HomeTab({
  ecoPoints,
  streakDays,
  challenges,
  onSearchClick,
  onPublishRide,
  showToast
}: HomeTabProps) {
  const [showPublishModal, setShowPublishModal] = useState(false);
  const [formOrigin, setFormOrigin] = useState('Ciudad Universitaria');
  const [formDestination, setFormDestination] = useState('Centro Histórico');
  const [formOriginCoords, setFormOriginCoords] = useState<Coords | null>(null);
  const [formDestinationCoords, setFormDestinationCoords] = useState<Coords | null>(null);
  const [formTime, setFormTime] = useState('18:00');
  const [formSeats, setFormSeats] = useState(3);
  const [formPrice, setFormPrice] = useState(15.00);

  const handlePublishSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formOrigin || !formDestination) {
      showToast('Por favor completa origen y destino.', 'error');
      return;
    }

    const originCoords = formOriginCoords ?? getCoordsForLocation(formOrigin);
    const destinationCoords = formDestinationCoords ?? getCoordsForLocation(formDestination);

    const customTrip: Partial<Trip> = {
      id: `trip-user-${Date.now()}`,
      driverName: `${USER_PROFILE.fullName} (Tú)`,
      driverAvatar: USER_PROFILE.avatar,
      driverRating: 5.0,
      totalTrips: USER_PROFILE.sharedTripsCount + 1,
      pointsToEarn: 30, // Double points for publishing!
      originName: formOrigin,
      originSub: "Salida personalizada",
      originLat: originCoords.lat,
      originLng: originCoords.lng,
      destinationName: formDestination,
      destinationSub: "Llegada estimada",
      destinationLat: destinationCoords.lat,
      destinationLng: destinationCoords.lng,
      departureTime: formTime,
      arrivalTime: "18:45",
      vehicleName: "Vehículo particular",
      vehicleColor: "Gris metálico",
      vehiclePlate: "P-450EC0",
      seatsFree: Number(formSeats),
      totalSeats: Number(formSeats),
      pricePerPerson: Number(formPrice),
      verified: true,
      memberSince: "Hoy",
      circleLevel: "Nivel Oro",
      preferences: ["No fumar", "Música variada", "Puntualidad"],
      features: ["Aire acond.", "Baúl disp."]
    };

    onPublishRide(customTrip);
    setShowPublishModal(false);
    showToast('¡Ruta publicada con éxito! Ganaste +30 EcoPuntos de bono', 'success');
  };

  return (
    <div className="space-y-6 pb-2 animate-fade-in w-full min-w-0 max-w-full overflow-x-hidden">
      {/* Hero + panel gamificación — tablet/desktop en 2 columnas */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6">
      {/* 1. Header de Usuario (Gamificado) */}
      <section className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100 flex items-center justify-between mt-0 lg:mt-0 lg:col-span-2">
        <div className="flex items-center gap-3">
          <div className="relative">
            <img 
              src={USER_PROFILE.avatar} 
              alt={USER_PROFILE.name} 
              className="w-12 h-12 rounded-full object-cover border-2 border-primary-50"
            />
            <span className="absolute -bottom-1 -right-1 bg-secondary text-white p-0.5 rounded-full border-2 border-white flex items-center justify-center">
              <Award className="w-3.5 h-3.5" />
            </span>
          </div>
          <div className="flex flex-col">
            <p className="text-xs text-neutral-600 font-medium font-sans">¡Bienvenido de vuelta!</p>
            <h2 className="text-lg font-bold text-neutral-900 leading-tight">
              ¡Hola, {USER_PROFILE.name}!
            </h2>
            <button 
              id="btn-quick-search"
              onClick={onSearchClick}
              className="mt-1.5 flex items-center gap-1.5 bg-primary-100 hover:bg-primary-500 hover:text-white text-primary-900 px-3 py-1 rounded-full text-[10px] font-bold transition-all w-fit cursor-pointer active:scale-95 shadow-xs"
            >
              <Search className="w-3.5 h-3.5" />
              <span>Buscar viaje rápido</span>
            </button>
          </div>
        </div>

        {/* EcoPuntos balance */}
        <div className="bg-primary-50 px-3 py-1.5 rounded-full flex items-center gap-1.5 border border-primary-100 shadow-xs">
          <Leaf className="w-4 h-4 text-primary fill-primary" />
          <span className="text-xs font-bold text-primary">{ecoPoints} pts</span>
        </div>
      </section>

      {/* Greeting Slogan */}
      <section className="px-1 lg:flex lg:flex-col lg:justify-center">
        <h1 className="text-2xl sm:text-3xl lg:text-[32px] font-bold tracking-tight text-neutral-900 leading-tight">
          Tu ciudad es más grande cuando la compartes.
        </h1>
        <p className="text-sm lg:text-base text-neutral-600 mt-1">
          Únete a la movilidad inteligente de RutaMate y acumula puntos sustentables.
        </p>
      </section>

      {/* 2. Gamification Panel (Racha & Progreso) */}
      <section className="bg-gradient-to-br from-white to-surface-bg rounded-2xl p-5 shadow-md border border-slate-100 lg:h-full">
        <div className="flex justify-between items-start mb-4">
          <div>
            <span className="text-[10px] uppercase tracking-wider text-neutral-600 font-bold">Tu rango del impacto</span>
            <h3 className="text-base font-bold text-neutral-900 mt-0.5 flex items-center gap-1">
              Guardián Eco <Trophy weight="fill" className="w-4 h-4 text-warning inline-block" />
            </h3>
          </div>
          <div className="text-right">
            <span className="text-[10px] uppercase tracking-wider text-neutral-600 font-bold">Racha activa</span>
            <div className="flex items-center gap-1 text-secondary font-bold text-sm mt-0.5 bg-secondary-container/20 px-2 py-0.5 rounded-full">
              <Zap className="w-3.5 h-3.5 fill-secondary text-secondary" />
              <span>{streakDays} días seguidos</span>
            </div>
          </div>
        </div>

        {/* Progress bar to next levels */}
        <div className="space-y-2 pt-2 border-t border-slate-100">
          <div className="flex justify-between text-xs font-semibold">
            <span className="text-neutral-600">Siguiente rango: <strong className="text-neutral-900">{USER_PROFILE.nextLevel}</strong></span>
            <span className="text-secondary">{USER_PROFILE.nextLevelProgress}% completado</span>
          </div>
          <div className="w-full bg-slate-200 h-2.5 rounded-full overflow-hidden relative shadow-inner">
            <div 
              className="bg-secondary h-full rounded-full transition-all duration-1000 relative overflow-hidden" 
              style={{ width: `${USER_PROFILE.nextLevelProgress}%` }}
            >
              <div className="absolute inset-0 progress-shimmer opacity-30"></div>
            </div>
          </div>
        </div>
      </section>
      </div>

      {/* 3. Selector de Modo (Acción Principal) */}
      <section className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-2 gap-3.5 max-w-2xl lg:max-w-none">
        <button 
          id="btn-buscar-viaje"
          onClick={onSearchClick}
          className="flex flex-col items-center justify-center gap-3 bg-primary text-white p-5 rounded-2xl shadow-md transition-all duration-300 hover:bg-primary-700 active:scale-95 text-center group border border-primary-500"
        >
          <div className="bg-white/20 p-2.5 rounded-full transition-transform duration-300 group-hover:scale-110">
            <Search className="w-6 h-6 text-white" />
          </div>
          <span className="font-bold text-sm tracking-tight">Buscar un viaje</span>
        </button>

        <button 
          id="btn-publicar-asiento"
          onClick={() => setShowPublishModal(true)}
          className="flex flex-col items-center justify-center gap-3 bg-secondary text-white p-5 rounded-2xl shadow-md transition-all duration-300 hover:bg-secondary-container hover:text-on-secondary-container active:scale-95 text-center group border border-secondary"
        >
          <div className="bg-white/20 p-2.5 rounded-full transition-transform duration-300 group-hover:scale-110">
            <Car className="w-6 h-6 text-white" />
          </div>
          <span className="font-bold text-sm tracking-tight">Publicar asiento</span>
        </button>
      </section>

      {/* 4. Widget de Desafío Activo */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-bold text-neutral-900">Desafíos de movilidad</h3>
          <button 
            onClick={() => showToast('¡Los desafíos se actualizan automáticamente todos los lunes!', 'info')}
            className="text-xs text-primary font-bold hover:underline"
          >
            Ver todos
          </button>
        </div>

        {/* Desafíos — scroll móvil, grilla tablet/desktop */}
        <div className="grid grid-cols-1 gap-4 pb-2 md:grid-cols-2 lg:grid-cols-3 lg:gap-4">
          {challenges.map((challenge) => {
            const progressPercent = Math.min((challenge.progressCurrent / challenge.progressTarget) * 100, 100);
            const isCompleted = challenge.progressCurrent >= challenge.progressTarget;

            return (
              <div 
                key={challenge.id}
                className={`w-full snap-center rounded-2xl p-4 shadow-sm border flex flex-col justify-between transition-transform duration-300 hover:translate-y-[-2px] ${
                  challenge.category === 'weekly' 
                    ? 'bg-sky-50/50 border-sky-100' 
                    : 'bg-emerald-50/50 border-emerald-100'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between mb-2">
                    <span className={`text-[9px] font-extrabold uppercase px-2 py-0.5 rounded-full ${
                      challenge.category === 'weekly' 
                        ? 'bg-sky-100 text-sky-800' 
                        : 'bg-emerald-100 text-emerald-800'
                    }`}>
                      {challenge.category === 'weekly' ? 'Semanal' : 'Logro'}
                    </span>
                    {isCompleted && (
                      <span className="bg-success text-white p-0.5 rounded-full">
                        <Check className="w-3 h-3" />
                      </span>
                    )}
                  </div>

                  <h4 className="text-sm font-bold text-neutral-900 leading-snug">
                    {challenge.title}
                  </h4>
                </div>

                <div className="mt-4 space-y-2">
                  <div className="flex justify-between text-[11px] font-semibold text-neutral-600">
                    <span>Progreso</span>
                    <span>{challenge.progressCurrent}/{challenge.progressTarget} viajes</span>
                  </div>
                  <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
                    <div 
                      className={`h-full transition-all duration-700 ${
                        challenge.category === 'weekly' ? 'bg-primary' : 'bg-secondary'
                      }`} 
                      style={{ width: `${progressPercent}%` }}
                    />
                  </div>
                  <div className="flex items-center gap-1 pt-1 text-xs font-bold text-secondary">
                    <PlusCircle className="w-3.5 h-3.5" />
                    <span>+{challenge.pointsReward} EcoPuntos de bono</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 5. Promotional / Mood Illustration section */}
      <section className="relative w-full h-36 sm:h-40 lg:h-48 rounded-2xl overflow-hidden shadow-sm border border-slate-100 group">
        <img 
          src="https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80&w=600" 
          alt="Carpool friendly illustration" 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary-900/80 to-transparent flex flex-col justify-center px-5 text-white">
          <p className="text-xs font-bold text-primary-100 tracking-widest uppercase mb-1">RutaMate conmigo</p>
          <p className="font-bold text-base leading-snug max-w-[200px]">
            Comparte hoy, protege el mañana.
          </p>
          <button 
            onClick={onSearchClick}
            className="flex items-center gap-1 text-xs text-white font-bold bg-white/20 hover:bg-white/30 w-fit px-3 py-1 rounded-full mt-2.5 transition-colors"
          >
            <span>Ver rutas</span>
            <ArrowRight className="w-3 h-3" />
          </button>
        </div>
      </section>

      {/* 6. Publicar Asiento Modal Form */}
      {showPublishModal && (
        <div className="fixed inset-0 bg-black/60 z-[300] flex items-end md:items-center justify-center backdrop-blur-xs p-4 overflow-y-auto">
          <div className="bg-white rounded-t-3xl md:rounded-3xl w-full max-w-md md:max-w-lg p-5 pb-8 space-y-4 animate-slide-up shadow-2xl relative">
            <button 
              onClick={() => setShowPublishModal(false)}
              className="absolute top-4 right-4 text-neutral-600 hover:text-neutral-900 bg-slate-100 p-1.5 rounded-full"
            >
              <X className="w-5 h-5" />
            </button>

            <div>
              <div className="flex items-center gap-2">
                <Car className="w-6 h-6 text-secondary" />
                <h3 className="text-lg font-bold text-neutral-950">Publicar un asiento libre</h3>
              </div>
              <p className="text-xs text-neutral-600">Suma pasajeros para dividir gastos y acumula EcoPuntos.</p>
            </div>

            <form onSubmit={handlePublishSubmit} className="space-y-4 pt-1">
              {/* Origin input */}
              <LocationAutocomplete
                variant="publish"
                label="Punto de origen"
                placeholder="Ej. Ciudad Universitaria, Puerta Principal"
                value={formOrigin}
                onChange={setFormOrigin}
                onSelect={(r) => setFormOriginCoords({ lat: r.lat, lng: r.lng })}
              />

              {/* Destination input */}
              <LocationAutocomplete
                variant="publish"
                label="Punto de destino"
                placeholder="Ej. Centro Histórico, Plaza Central"
                value={formDestination}
                onChange={setFormDestination}
                onSelect={(r) => setFormDestinationCoords({ lat: r.lat, lng: r.lng })}
              />

              {/* Hour & Seats & Price */}
              <div className="grid grid-cols-3 gap-3">
                <div className="space-y-1 relative z-10">
                  <label className="text-xs font-bold text-neutral-700 block">Hora de salida</label>
                  <DateTimePicker
                    mode="time"
                    variant="publish"
                    value={formTime}
                    onChange={(t) => setFormTime(t)}
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-neutral-700 block">Asientos</label>
                  <select 
                    value={formSeats}
                    onChange={(e) => setFormSeats(Number(e.target.value))}
                    className="w-full text-sm border border-slate-300 rounded-xl px-3 py-2 focus:ring-2 focus:ring-secondary focus:border-secondary outline-none text-center font-semibold bg-white"
                  >
                    {[1, 2, 3, 4, 5, 6].map(num => (
                      <option key={num} value={num}>{num}</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-neutral-700 block">Aporte justo</label>
                  <div className="relative">
                    <span className="absolute left-2.5 top-2.5 text-xs text-neutral-600 font-semibold">$</span>
                    <input 
                      type="number" 
                      step="1"
                      value={formPrice}
                      onChange={(e) => setFormPrice(Number(e.target.value))}
                      className="w-full text-sm border border-slate-300 rounded-xl pl-5 pr-2 py-2 focus:ring-2 focus:ring-secondary focus:border-secondary outline-none text-center font-semibold"
                    />
                  </div>
                </div>
              </div>

              {/* Security reassure badge */}
              <div className="flex gap-2 p-3 bg-secondary-container/10 border border-secondary-container/20 rounded-xl">
                <ShieldCheck className="w-5 h-5 text-secondary flex-shrink-0" />
                <p className="text-[11px] text-on-secondary-container leading-tight">
                  <strong className="block">Trayecto seguro verificado</strong>
                  Al publicar, tu identidad y placa registrada se validan automáticamente con tu círculo de confianza.
                </p>
              </div>

              <button 
                type="submit"
                className="w-full h-12 bg-secondary text-white font-bold rounded-xl shadow-md flex items-center justify-center gap-2 hover:bg-secondary-container hover:text-on-secondary-container transition-colors"
              >
                <span>Siguiente: publicar ruta</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
