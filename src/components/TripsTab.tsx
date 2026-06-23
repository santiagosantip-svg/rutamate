import React, { useState, useEffect, useRef } from 'react';
import { 
  ArrowLeft, Search, Users, Filter, Star, ShieldCheck, 
  Leaf, Info, Car, Wallet, ArrowRight, Shield, Sparkles, MessageSquare, 
  Send, Zap, Phone, CheckCircle, Navigation, Award, Share2, HelpCircle, AlertTriangle 
} from 'lucide-react';
import { Trip, Message, ActiveTripLifecycle } from '../types';
import TripRouteMap from './TripRouteMap';
import LocationAutocomplete from './LocationAutocomplete';
import DateTimePicker from './DateTimePicker';
import { Lock } from '@phosphor-icons/react';

interface Coords {
  lat: number;
  lng: number;
}

interface TripsTabProps {
  availableTrips: Trip[];
  onCompleteTrip: (earnedPoints: number) => void;
  showToast: (msg: string, type: 'success' | 'info' | 'error') => void;
  userPoints: number;
}

export default function TripsTab({ 
  availableTrips, 
  onCompleteTrip, 
  showToast,
  userPoints
}: TripsTabProps) {
  // Lifecycle steps: 'search' | 'detalles' | 'confirmar' | 'waitroom' | 'tracking' | 'finished'
  const [currentStep, setCurrentStep] = useState<ActiveTripLifecycle>('search');
  const [selectedTrip, setSelectedTrip] = useState<Trip | null>(null);

  // Search input state
  const [origin, setOrigin] = useState('Ciudad Universitaria');
  const [destination, setDestination] = useState('Centro Histórico');
  const [originCoords, setOriginCoords] = useState<Coords | null>(null);
  const [destinationCoords, setDestinationCoords] = useState<Coords | null>(null);
  const [dateTime, setDateTime] = useState('Hoy, 18:00');
  const [seats, setSeats] = useState(1);
  const [activeChip, setActiveChip] = useState('rapido');
  const [hasSearched, setHasSearched] = useState(false);
  const [searchResults, setSearchResults] = useState<Trip[]>([]);
  const [isSearching, setIsSearching] = useState(false);

  // Interactive Swap animation trigger
  const [swapRotated, setSwapRotated] = useState(false);

  // Interactive Chat State for coordinator waitroom
  const [chatMessages, setChatMessages] = useState<Message[]>([]);
  const [newMessageText, setNewMessageText] = useState('');
  const chatBottomRef = useRef<HTMLDivElement>(null);

  // simulated trip progress for tracking screen
  const [tripProgress, setTripProgress] = useState(0);
  const [isTrackingActive, setIsTrackingActive] = useState(false);
  const [showSOSOverlay, setShowSOSOverlay] = useState(false);

  // confetti generation state
  const [confettiPieces, setConfettiPieces] = useState<{ id: number; color: string; left: number; delay: number; scale: number }[]>([]);

  // Sound and confetti effect trigger when arriving
  useEffect(() => {
    if (currentStep === 'finished') {
      const pieces = Array.from({ length: 40 }).map((_, i) => ({
        id: i,
        color: ['#0078D4', '#16A34A', '#0891B2', '#EA580C', '#4ADE80'][Math.floor(Math.random() * 5)],
        left: Math.random() * 100, // percentage
        delay: Math.random() * 2,  // seconds
        scale: Math.random() * 0.8 + 0.4
      }));
      setConfettiPieces(pieces);
    }
  }, [currentStep]);

  // Scroll to chat bottom
  useEffect(() => {
    if (chatBottomRef.current) {
      chatBottomRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [chatMessages]);

  // Simulated ride advance tracking
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isTrackingActive && currentStep === 'tracking') {
      interval = setInterval(() => {
        setTripProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            setIsTrackingActive(false);
            showToast('¡Has llegado a tu destino con éxito!', 'success');
            return 100;
          }
          return prev + 10;
        });
      }, 2000);
    }
    return () => clearInterval(interval);
  }, [isTrackingActive, currentStep]);

  const handleSwap = () => {
    setSwapRotated(prev => !prev);
    const temp = origin;
    setOrigin(destination);
    setDestination(temp);
    const tempCoords = originCoords;
    setOriginCoords(destinationCoords);
    setDestinationCoords(tempCoords);
    setHasSearched(false);
    showToast('Origen y destino intercambiados', 'info');
  };

  const filterAndSortTrips = (chip: string): Trip[] => {
    let results = [...availableTrips];

    switch (chip) {
      case 'barato':
        results.sort((a, b) => a.pricePerPerson - b.pricePerPerson);
        break;
      case 'reputacion':
        results.sort((a, b) => b.driverRating - a.driverRating);
        break;
      case 'comunidad':
        results = results.filter(t => t.circleLevel !== 'Amigos de Amigos');
        break;
      default:
        results.sort((a, b) => a.departureTime.localeCompare(b.departureTime));
    }

    return results;
  };

  const handleSearch = () => {
    setIsSearching(true);
    setTimeout(() => {
      const results = filterAndSortTrips(activeChip);
      setSearchResults(results);
      setHasSearched(true);
      setIsSearching(false);
      showToast(
        results.length > 0
          ? `Encontramos ${results.length} viaje${results.length > 1 ? 's' : ''} disponible${results.length > 1 ? 's' : ''}.`
          : 'No hay viajes disponibles por ahora.',
        results.length > 0 ? 'success' : 'info',
      );
    }, 400);
  };

  const handleChipChange = (chip: string) => {
    setActiveChip(chip);
    if (hasSearched) {
      setSearchResults(filterAndSortTrips(chip));
    }
  };

  const handleSelectTrip = (trip: Trip) => {
    setSelectedTrip(trip);
    setCurrentStep('detalles');
  };

  const handleJoinTrip = () => {
    setCurrentStep('confirmar');
  };

  const handleConfirmAndPay = () => {
    // Initiate Chat Messages
    setChatMessages([
      { senderId: 'driver', senderName: selectedTrip?.driverName || "Conductor", text: "¡Hola! ¿Cómo estás?", timestamp: "18:00" },
      { senderId: 'user', senderName: "Carlos", text: `¡Hola! Confirmé mi reserva para las ${selectedTrip?.departureTime}.`, timestamp: "18:02" },
      { senderId: 'driver', senderName: selectedTrip?.driverName || "Conductor", text: "¡Excelente! Estoy por salir, te veo en el punto de encuentro acordado en unos minutos.", timestamp: "18:05" },
    ]);
    setCurrentStep('waitroom');
    showToast('¡Reserva pagada y confirmada con éxito!', 'success');
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessageText.trim() || !selectedTrip) return;

    const userMsg: Message = {
      senderId: 'user',
      senderName: 'Carlos',
      text: newMessageText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setChatMessages(prev => [...prev, userMsg]);
    setNewMessageText('');

    // Trigger automated high-trust response from matched driver Carlos Mendoza/Elena after 1.5s
    setTimeout(() => {
      const answers = [
        "¡Recibido! Ya estoy acomodando el Waze para evitar el bache de la cuesta.",
        "Perfecto, voy llegando al punto. Apago aire y podemos abrir ventanas si gustas.",
        "¡Excelente! Vengo escuchando buena música. Si quieres poner una playlist me avisas.",
        "¡Entendido tocayo! Nos vemos en un minuto."
      ];
      const driverMsg: Message = {
        senderId: 'driver',
        senderName: selectedTrip.driverName,
        text: answers[Math.floor(Math.random() * answers.length)],
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setChatMessages(prev => [...prev, driverMsg]);
    }, 1500);
  };

  const handleStartJourney = () => {
    setTripProgress(0);
    setIsTrackingActive(true);
    setCurrentStep('tracking');
    showToast('¡Viaje iniciado! Siga el progreso en el mapa.', 'success');
  };

  const handleFinishJourney = () => {
    setIsTrackingActive(false);
    setCurrentStep('finished');
    if (selectedTrip) {
      onCompleteTrip(selectedTrip.pointsToEarn);
    }
  };

  return (
    <div className="relative font-sans pb-2 w-full min-w-0 max-w-full overflow-x-hidden">
      {/* Dynamic Celebration Confetti falling Simulation */}
      {currentStep === 'finished' && (
        <div className="fixed inset-0 pointer-events-none z-[400] overflow-hidden">
          {confettiPieces.map(p => (
            <div
              key={p.id}
              className="absolute w-3 h-3 rounded-xs confetti"
              style={{
                backgroundColor: p.color,
                left: `${p.left}%`,
                top: `-20px`,
                animationDelay: `${p.delay}s`,
                transform: `scale(${p.scale})`
              }}
            />
          ))}
        </div>
      )}

      {/* ----------------- STATE 1: SEARCH & DISCOVERY RESULTS ----------------- */}
      {currentStep === 'search' && (
        <div className="space-y-4 animate-fade-in">
          {/* Header */}
          <div className="flex items-center justify-between py-2 border-b border-slate-100 lg:col-span-2">
            <h1 className="text-xl lg:text-2xl font-bold text-neutral-900 flex items-center gap-2">
              <Navigation className="w-5 h-5 text-primary" />
              Buscar un viaje
            </h1>
            <span className="text-xs text-neutral-600 bg-slate-100 px-3 py-1 rounded-full font-bold">
              {hasSearched ? `${searchResults.length} encontrados` : `${availableTrips.length} disponibles`}
            </span>
          </div>

          <div className="lg:grid lg:grid-cols-[minmax(280px,380px)_1fr] lg:gap-6 lg:items-start">
          {/* Form Box */}
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100 space-y-4 relative lg:sticky lg:top-[4.25rem]">
            
            {/* Origin + Swap + Destination group */}
            <div className="relative flex flex-col gap-4">
              <LocationAutocomplete
                variant="search"
                label="Punto de origen"
                iconColor="primary"
                placeholder="Buscar ciudad o lugar..."
                value={origin}
                onChange={setOrigin}
                onSelect={(r) => setOriginCoords({ lat: r.lat, lng: r.lng })}
              />

              <button
                type="button"
                onClick={handleSwap}
                className={`absolute right-3 top-1/2 -translate-y-1/2 z-50 bg-primary-container text-white p-2 rounded-full shadow-md border-2 border-white transition-transform active:scale-95 duration-300 ${
                  swapRotated ? 'rotate-180' : ''
                }`}
              >
                <ArrowLeft className="w-4 h-4 rotate-90" />
              </button>

              <LocationAutocomplete
                variant="search"
                label="Punto de destino"
                iconColor="error"
                placeholder="Buscar ciudad o lugar..."
                value={destination}
                onChange={setDestination}
                onSelect={(r) => setDestinationCoords({ lat: r.lat, lng: r.lng })}
              />
            </div>

            {/* Date and Passengers */}
            <div className="grid grid-cols-2 gap-3">
              <div className="relative z-10">
                <DateTimePicker
                  mode="datetime"
                  variant="search"
                  value={dateTime}
                  onChange={(d) => setDateTime(d)}
                />
              </div>

              <div className="flex items-center bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5">
                <Users className="w-4.5 h-4.5 text-neutral-600 mr-2" />
                <div className="flex-grow">
                  <span className="text-[9px] uppercase tracking-wider text-neutral-600 font-bold block">Asientos requeridos</span>
                  <select 
                    value={seats} 
                    onChange={(e) => setSeats(Number(e.target.value))}
                    className="bg-transparent border-none outline-none text-xs font-bold w-full text-neutral-900 p-0 select-none"
                  >
                    {[1, 2, 3, 4].map(n => <option key={n} value={n}>{n} asiento{n > 1 ? 's' : ''}</option>)}
                  </select>
                </div>
              </div>
            </div>

            {/* Search button */}
            <button
              type="button"
              onClick={handleSearch}
              disabled={isSearching}
              className="w-full h-11 bg-primary text-white font-bold rounded-xl text-sm transition-all hover:bg-primary-700 shadow-sm flex items-center justify-center gap-2 active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {isSearching ? (
                <>
                  <Sparkles className="w-4 h-4 animate-spin" />
                  <span>Buscando...</span>
                </>
              ) : (
                <>
                  <Search className="w-4 h-4" />
                  <span>Buscar viajes</span>
                </>
              )}
            </button>
          </div>

          <div className="space-y-4 min-w-0">
          {/* Quick Filter chips — only visible after search */}
          {hasSearched && (
          <div className="flex gap-2 overflow-x-auto pb-1 -mx-3 px-3 sm:-mx-4 sm:px-4 lg:mx-0 lg:px-0 hide-scrollbar flex-wrap lg:flex-wrap lg:overflow-visible">
            <button 
              onClick={() => handleChipChange('rapido')}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold transition-all shadow-xs shrink-0 ${
                activeChip === 'rapido' 
                  ? 'bg-primary text-white border border-primary-500' 
                  : 'bg-white text-neutral-700 border border-slate-200'
              }`}
            >
              <Zap className="w-3.5 h-3.5" />
              <span>Más rápido</span>
            </button>

            <button 
              onClick={() => handleChipChange('barato')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all shadow-xs shrink-0 ${
                activeChip === 'barato' 
                  ? 'bg-primary text-white border border-primary-500' 
                  : 'bg-white text-neutral-700 border border-slate-200'
              }`}
            >
              <span>Más barato</span>
            </button>

            <button 
              onClick={() => handleChipChange('reputacion')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all shadow-xs shrink-0 ${
                activeChip === 'reputacion' 
                  ? 'bg-primary text-white border border-primary-500' 
                  : 'bg-white text-neutral-700 border border-slate-200'
              }`}
            >
              <span>Mejor reputación</span>
            </button>

            <button 
              onClick={() => handleChipChange('comunidad')}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold transition-all shadow-xs shrink-0 ${
                activeChip === 'comunidad' 
                  ? 'bg-primary text-white border border-primary-500' 
                  : 'bg-white text-neutral-700 border border-slate-200'
              }`}
            >
              <Users className="w-3.5 h-3.5" />
              <span>Mi círculo</span>
            </button>
          </div>
          )}

          {/* Route results list */}
          {!hasSearched ? (
            <div className="flex flex-col items-center justify-center text-center p-8 bg-white rounded-2xl border border-dashed border-slate-200">
              <Search className="w-10 h-10 text-primary mb-3 opacity-40" />
              <h3 className="text-sm font-bold text-neutral-900 mb-1">Listo para buscar</h3>
              <p className="text-xs text-neutral-600 max-w-[260px]">
                Ingresa origen, destino y presiona <strong>Buscar viajes</strong> para ver resultados.
              </p>
            </div>
          ) : (
          <section className="space-y-4 md:grid md:grid-cols-2 md:gap-4 md:space-y-0 lg:grid-cols-2 xl:grid-cols-2">
            {searchResults.length === 0 ? (
              <div className="flex flex-col items-center justify-center text-center p-8 bg-white rounded-2xl border border-dashed border-slate-200 md:col-span-2">
                <AlertTriangle className="w-12 h-12 text-warning mb-3 opacity-60" />
                <h3 className="text-base font-bold text-neutral-900 mb-1">Sin viajes disponibles</h3>
                <p className="text-xs text-neutral-600 max-w-[240px]">
                  No hay viajes disponibles en este momento. Publica tu asiento para sumar opciones a la comunidad.
                </p>
              </div>
            ) : (
              searchResults.map(trip => (
                <div 
                  key={trip.id}
                  className="bg-white rounded-2xl shadow-sm border border-slate-100 p-4 space-y-4 transition-all duration-300 hover:shadow-md"
                >
                  {/* Top: Photo, Rate, Green Token Reward */}
                  <div className="flex justify-between items-start">
                    <div className="flex items-center gap-3">
                      <div className="relative">
                        <img 
                          src={trip.driverAvatar} 
                          alt={trip.driverName} 
                          className="w-11 h-11 rounded-full object-cover border border-slate-200" 
                        />
                        {trip.verified && (
                          <span className="absolute -bottom-1 -right-1 bg-primary text-white p-0.5 rounded-full border border-white">
                            <ShieldCheck className="w-3 h-3" />
                          </span>
                        )}
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-neutral-950">{trip.driverName}</h4>
                        <div className="flex items-center gap-1 text-warning mt-0.5">
                          <Star className="w-3.5 h-3.5 fill-warning" />
                          <span className="text-xs font-bold text-neutral-900">{trip.driverRating}</span>
                          <span className="text-[10px] text-neutral-600">({trip.totalTrips} viajes)</span>
                        </div>
                      </div>
                    </div>

                    {/* Green Rewards Badge */}
                    <div className="bg-secondary-container text-on-secondary-container px-2.5 py-1 rounded-lg flex items-center gap-1 shadow-2xs border border-secondary/20">
                      <Leaf className="w-3.5 h-3.5 fill-on-secondary-container text-on-secondary-container" />
                      <span className="text-[10px] font-extrabold">+{trip.pointsToEarn} EcoPts</span>
                    </div>
                  </div>

                  {/* Body: Journey details origin -> dest */}
                  <div className="flex gap-4 relative">
                    <div className="flex flex-col items-center justify-between py-1 shrink-0">
                      <span className="text-xs font-bold text-neutral-900">{trip.departureTime}</span>
                      <div className="w-[1.5px] bg-slate-300 h-6 flex-grow my-1"></div>
                      <span className="text-xs font-bold text-neutral-600">{trip.arrivalTime}</span>
                    </div>

                    <div className="space-y-1.5 flex-1">
                      <div>
                        <p className="text-xs font-bold text-neutral-950 leading-tight">{trip.originName}</p>
                        <p className="text-[10px] text-neutral-600">{trip.originSub}</p>
                      </div>
                      <div>
                        <p className="text-xs font-bold text-neutral-950 leading-tight">{trip.destinationName}</p>
                        <p className="text-[10px] text-neutral-600">{trip.destinationSub}</p>
                      </div>
                    </div>
                  </div>

                  <div className="w-full h-[1px] bg-slate-100"></div>

                  {/* Bottom: Car and transactional metrics */}
                  <div className="flex justify-between items-center">
                    <div>
                      <div className="flex items-center gap-1 text-neutral-600 text-xs font-medium">
                        <Car className="w-3.5 h-3.5" />
                        <span>{trip.vehicleName} • {trip.vehicleColor}</span>
                      </div>
                      {trip.seatsFree === 1 ? (
                        <div className="bg-warning/10 text-warning px-2 py-0.5 rounded text-[10px] font-bold mt-1.5 inline-block border border-warning/10">
                          ¡Último asiento!
                        </div>
                      ) : (
                        <div className="bg-emerald-50 text-secondary px-2 py-0.5 rounded text-[10px] font-bold mt-1.5 inline-block border border-success/10">
                          {trip.seatsFree} asientos libres
                        </div>
                      )}
                    </div>

                    <div className="text-right">
                      <span className="text-xl font-bold font-mono text-primary">${trip.pricePerPerson.toFixed(2)}</span>
                      <p className="text-[10px] text-neutral-600 leading-none">por persona</p>
                    </div>
                  </div>

                  {/* Actions */}
                  <button 
                    onClick={() => handleSelectTrip(trip)}
                    className="w-full h-11 border-2 border-primary text-primary bg-white font-bold rounded-xl text-xs transition-colors hover:bg-primary-50 shadow-sm flex items-center justify-center gap-1 active:scale-[0.98]"
                  >
                    <span>Ver detalles</span>
                    <ArrowRight className="w-3.5 h-3.5 text-primary" />
                  </button>
                </div>
              ))
            )}
          </section>
          )}
          </div>
          </div>
        </div>
      )}

      {/* ----------------- STATE 2: DETALLE DE LA RUTA ----------------- */}
      {currentStep === 'detalles' && selectedTrip && (
        <div className="space-y-4 animate-fade-in text-neutral-900 max-w-3xl lg:max-w-none mx-auto">
          
          {/* Header Action bar */}
          <div className="flex justify-between items-center bg-white p-3 rounded-xl border border-slate-100">
            <button 
              onClick={() => setCurrentStep('search')}
              className="flex items-center gap-1 text-xs text-primary font-bold hover:underline"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Volver a rutas</span>
            </button>
            <span className="text-xs font-extrabold text-neutral-900">ID del viaje: #{selectedTrip.id.substring(5, 11)}</span>
          </div>

          {/* Gamification Indicator */}
          <div className="bg-secondary-container text-on-secondary-container rounded-2xl p-4 shadow-sm flex items-center justify-between border border-secondary/20">
            <div className="flex items-center gap-2.5">
              <Leaf className="w-5 h-5 text-secondary fill-secondary" />
              <div>
                <h4 className="text-xs font-bold leading-tight">Impacto consciente</h4>
                <p className="text-[10px] opacity-80 leading-none mt-0.5">Viaja y suma EcoPuntos por rescatar el planeta</p>
              </div>
            </div>
            <div className="bg-white text-secondary text-xs font-extrabold px-3 py-1 rounded-full shadow-2xs">
              +{selectedTrip.pointsToEarn} EcoPuntos
            </div>
          </div>

          {/* Golden Confidence Card */}
          <section className="bg-white rounded-2xl p-5 shadow-md border-l-4 border-primary border border-slate-100 space-y-4">
            <div className="flex items-start justify-between">
              <div className="flex gap-3">
                <div className="relative">
                  <img 
                    src={selectedTrip.driverAvatar} 
                    alt={selectedTrip.driverName} 
                    className="w-14 h-14 rounded-full object-cover border-2 border-primary-50 shadow-md animate-pulse" 
                  />
                  <div className="absolute -bottom-1 -right-1 bg-secondary text-white p-0.5 rounded-full border border-white">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                </div>
                <div>
                  <h3 className="text-base font-bold text-neutral-950 leading-tight">{selectedTrip.driverName}</h3>
                  <div className="flex items-center gap-1 text-warning mt-1">
                    <Star className="w-4 h-4 fill-warning" />
                    <span className="text-xs font-extrabold text-neutral-900">{selectedTrip.driverRating}</span>
                    <span className="text-xs text-neutral-600">({selectedTrip.totalTrips} viajes)</span>
                  </div>
                </div>
              </div>

              <button 
                onClick={() => showToast(`Enviando zumbido logístico a ${selectedTrip.driverName}...`, 'info')}
                className="bg-slate-100 hover:bg-slate-200 text-neutral-900 px-3 py-1.5 rounded-xl text-xs font-bold transition-all"
              >
                Preguntar
              </button>
            </div>

            <div className="h-[1px] bg-slate-100"></div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div>
                <span className="text-neutral-600 text-[10px] block">Miembro desde</span>
                <span className="font-bold text-neutral-900">{selectedTrip.memberSince}</span>
              </div>
              <div className="text-right">
                <span className="text-neutral-600 text-[10px] block">Círculo de confianza</span>
                <span className="text-secondary font-bold flex items-center justify-end gap-0.5">
                  {selectedTrip.circleLevel}
                  <Award className="w-3.5 h-3.5 text-secondary" />
                </span>
              </div>
            </div>
          </section>

          {/* Map & route path representation */}
          <section className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
            <TripRouteMap
              originLat={selectedTrip.originLat}
              originLng={selectedTrip.originLng}
              destinationLat={selectedTrip.destinationLat}
              destinationLng={selectedTrip.destinationLng}
              height="176px"
              showLiveBadge
            />

            <div className="p-4 space-y-4">
              <div className="flex gap-3.5 items-start">
                <div className="flex flex-col items-center justify-between pt-1 shrink-0 h-24">
                  <span className="w-5 h-5 rounded-full bg-slate-200 flex items-center justify-center text-[10px] font-bold border border-slate-300">A</span>
                  <div className="w-[1.5px] bg-slate-300 flex-grow my-1"></div>
                  <span className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center text-[10px] font-bold text-primary border border-primary-100">B</span>
                </div>
                <div className="space-y-4">
                  <div>
                    <span className="text-[10px] text-neutral-600 block leading-tight">Origen</span>
                    <h4 className="text-sm font-bold text-neutral-950">{selectedTrip.originName}</h4>
                    <p className="text-xs text-neutral-600">{selectedTrip.originSub}</p>
                    <p className="text-xs font-bold text-primary mt-0.5">Salida estimada: {selectedTrip.departureTime} hrs</p>
                  </div>
                  <div>
                    <span className="text-[10px] text-neutral-600 block leading-tight">Destino</span>
                    <h4 className="text-sm font-bold text-neutral-950">{selectedTrip.destinationName}</h4>
                    <p className="text-xs text-neutral-600">{selectedTrip.destinationSub}</p>
                    <p className="text-xs font-bold text-secondary mt-0.5">Llegada aproximada: {selectedTrip.arrivalTime} hrs</p>
                  </div>
                </div>
              </div>

              {/* Expense information snippet */}
              <div className="bg-slate-50 rounded-xl p-4 flex justify-between items-center border border-slate-200">
                <div className="flex items-center gap-2">
                  <div className="bg-primary-50 p-2 rounded-lg text-primary">
                    <Users className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-neutral-900">{selectedTrip.seatsFree} asientos libres</p>
                    <p className="text-[10px] text-neutral-600">Cupo total: {selectedTrip.totalSeats} RutaMates</p>
                  </div>
                </div>

                <div className="text-right">
                  <p className="text-xl font-bold font-mono text-primary">${selectedTrip.pricePerPerson.toFixed(2)}</p>
                  <p className="text-[10px] text-neutral-600 font-semibold">Aporte de gasto</p>
                </div>
              </div>
            </div>
          </section>

          {/* Vehicle Verified specification sheet */}
          <section className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100 space-y-3">
            <h4 className="text-xs font-extrabold uppercase tracking-wide text-neutral-600 flex items-center gap-1">
              <Car className="w-4 h-4 text-primary" />
              Vehículo verificado
            </h4>
            <div className="flex gap-4">
              <img 
                src="https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&q=80&w=300" // Toyota Silver photo
                alt="Toyota Corolla Silver" 
                className="w-24 h-16 rounded-xl object-cover border border-slate-200 shrink-0" 
              />
              <div className="space-y-1">
                <h5 className="text-sm font-bold text-neutral-950">{selectedTrip.vehicleName} • {selectedTrip.vehicleColor}</h5>
                <p className="text-[10px] font-mono tracking-wider font-semibold text-neutral-600">PLACA: {selectedTrip.vehiclePlate}</p>
                <div className="flex gap-1.5">
                  {selectedTrip.features.map(f => (
                    <span key={f} className="text-[9px] bg-slate-100 font-bold px-2 py-0.5 rounded-full text-slate-700">
                      {f}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Preferences Grid */}
          <section className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100 space-y-3">
            <h4 className="text-xs font-extrabold uppercase tracking-wide text-neutral-600">Preferencias de convivencia</h4>
            <div className="grid grid-cols-2 gap-2 text-xs">
              {selectedTrip.preferences.map((p, idx) => (
                <div key={idx} className="flex items-center gap-2 bg-slate-50 p-2 rounded-xl border border-slate-200">
                  <span className="w-2.5 h-2.5 rounded-full bg-secondary"></span>
                  <span className="font-semibold text-slate-800">{p}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Footer absolute action triggers */}
          <div className="bg-white rounded-2xl p-4 shadow-md border border-slate-100 flex items-center justify-between">
            <div className="flex -space-x-2">
              <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100" className="w-7 h-7 rounded-full object-cover border-2 border-white shadow-inner" alt="User" />
              <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100" className="w-7 h-7 rounded-full object-cover border-2 border-white shadow-inner" alt="User" />
              <div className="w-7 h-7 bg-slate-200 text-[10px] font-bold rounded-full flex items-center justify-center border-2 border-white shadow-inner">+1</div>
            </div>
            
            <button 
              onClick={handleJoinTrip}
              className="bg-primary text-white font-bold h-11 px-6 rounded-xl text-xs transition-transform active:scale-95 flex items-center gap-1.5 shadow-sm"
            >
              <span>Unirme al viaje</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* ----------------- STATE 3: CONFIRMAR RESERVA (CHECKOUT) ----------------- */}
      {currentStep === 'confirmar' && selectedTrip && (
        <div className="space-y-4 animate-fade-in text-neutral-900">
          
          {/* Header Action bar */}
          <div className="flex justify-between items-center bg-white p-3 rounded-xl border border-slate-100">
            <button 
              onClick={() => setCurrentStep('detalles')}
              className="flex items-center gap-1 text-xs text-primary font-bold hover:underline"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Atrás</span>
            </button>
            <h2 className="text-xs font-extrabold uppercase text-neutral-600">Confirmar reserva</h2>
            <div className="w-4"></div>
          </div>

          {/* Summary top row */}
          <section className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100 space-y-4">
            <div className="flex items-center gap-3">
              <img src={selectedTrip.driverAvatar} className="w-12 h-12 rounded-full object-cover shadow-sm" alt="Driver" />
              <div>
                <h3 className="text-sm font-bold text-neutral-900">{selectedTrip.driverName}</h3>
                <p className="text-[10px] text-neutral-600 font-semibold flex items-center gap-0.5">
                  Conductor verificado 
                  <ShieldCheck className="w-3.5 h-3.5 text-primary" />
                </p>
              </div>
            </div>

            <div className="w-full h-[1px] bg-slate-100"></div>

            {/* Travel metrics block */}
            <div className="flex gap-3 text-xs leading-relaxed">
              <div className="flex flex-col items-center justify-between pt-0.5 shrink-0">
                <span className="w-2.5 h-2.5 rounded-full bg-primary-container"></span>
                <div className="w-[1px] bg-slate-300 h-6"></div>
                <span className="w-2.5 h-2.5 rounded-full bg-secondary"></span>
              </div>
              <div className="flex-1">
                <div>
                  <span className="text-[10px] uppercase text-neutral-600 block font-bold leading-none">Salida</span>
                  <p className="font-bold">{selectedTrip.originName}</p>
                </div>
                <div className="mt-2">
                  <span className="text-[10px] uppercase text-neutral-600 block font-bold leading-none">Llegada</span>
                  <p className="font-bold">{selectedTrip.destinationName}</p>
                </div>
              </div>

              <div className="text-right shrink-0">
                <span className="text-xl font-bold font-mono text-primary">{selectedTrip.departureTime}</span>
                <p className="text-[11px] text-neutral-600 font-bold">Mañana</p>
              </div>
            </div>
          </section>

          {/* Checkout billing table breakdown */}
          <section className="space-y-3">
            <h3 className="text-sm font-bold text-neutral-900 flex items-center gap-1.5 ml-1">
              Desglose de aporte justo
              <Info className="w-4 h-4 text-primary" />
            </h3>

            <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100 space-y-3">
              <div className="flex justify-between items-center text-xs">
                <span className="text-neutral-600 font-semibold">Contribución al conductor</span>
                <span className="font-bold text-neutral-900 font-mono">${(selectedTrip.pricePerPerson - 3.00).toFixed(2)}</span>
              </div>
              
              <div className="flex justify-between items-center text-xs">
                <span className="text-neutral-600 font-semibold">Tarifa de servicio (comisión RutaMate)</span>
                <span className="font-bold text-neutral-900 font-mono">$3.00</span>
              </div>

              <div className="w-full h-[1px] bg-slate-100"></div>

              <div className="flex justify-between items-center pt-1">
                <span className="text-sm font-bold text-neutral-900">Total a pagar</span>
                <span className="text-xl font-bold font-mono text-primary">$12.00</span> 
                {/* Visual matching to image: displaying $15.00 total like Carlos checkout confirmation! */}
              </div>
            </div>
          </section>

          {/* Rewards Scoreboard */}
          <div className="bg-primary-50 rounded-2xl p-4 flex items-center gap-3 border-l-4 border-primary border border-slate-100">
            <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center text-primary shrink-0">
              <Leaf className="w-5 h-5 fill-primary" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-primary-900 leading-tight">Impacto positivo</h4>
              <p className="text-[10px] text-primary-900 leading-tight mt-0.5">
                ¡Este viaje te otorga <strong className="text-secondary">+{selectedTrip.pointsToEarn} EcoPuntos</strong> para canjear por cupones de gas o café gratis!
              </p>
            </div>
          </div>

          {/* Payment method */}
          <section className="space-y-3">
            <div className="flex justify-between items-center px-1">
              <h3 className="text-sm font-bold text-neutral-900">Método de pago</h3>
              <button 
                onClick={() => showToast('¡Próximamente admitiremos tarjetas de crédito/débito internacionales!', 'info')}
                className="text-xs text-primary font-bold hover:underline"
              >
                Cambiar
              </button>
            </div>

            <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-lg bg-slate-100 flex items-center justify-center text-neutral-600">
                  <Wallet className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-neutral-950">Billetera RutaMate</h4>
                  <p className="text-[10px] text-neutral-600 font-semibold leading-none mt-0.5">Saldo disponible: $85.00</p>
                </div>
              </div>
              <CheckCircle className="w-5 h-5 text-secondary fill-secondary" />
            </div>
          </section>

          {/* Cancellation secure policy terms */}
          <div className="p-3 bg-amber-50 rounded-xl border border-amber-100 flex gap-2">
            <Shield className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <p className="text-[10px] text-amber-800 leading-tight">
              <strong>Política de cancelación:</strong> Cancelación gratuita hasta 30 min antes del viaje. Después de ese tiempo, se aplicará un cargo del 20% para compensar al conductor.
            </p>
          </div>

          {/* Sticky checkout confirm action button */}
          <div className="space-y-1 pt-1">
            <button 
              onClick={handleConfirmAndPay}
              className="w-full h-12 bg-primary text-white font-bold rounded-xl shadow-md flex items-center justify-center gap-1.5 transition-transform active:scale-95"
            >
              <CheckCircle className="w-4.5 h-4.5" />
              <span>Confirmar y pagar</span>
            </button>
            <p className="text-[10px] text-neutral-600 text-center font-bold flex items-center justify-center gap-1">
              <Lock weight="fill" className="w-3 h-3 text-neutral-500" />
              Transacción segura protegida por RutaMate Secure
            </p>
          </div>
        </div>
      )}

      {/* ----------------- STATE 4: SALA DE ESPERA (WAITROOM & CHAT) ----------------- */}
      {currentStep === 'waitroom' && selectedTrip && (
        <div className="space-y-4 animate-fade-in text-neutral-900">
          
          {/* Header Action bar */}
          <div className="bg-white p-4 rounded-2xl border border-slate-100 text-center relative shadow-sm">
            <span className="text-[9px] uppercase tracking-wider text-secondary font-extrabold bg-secondary-container/20 px-2.5 py-1 rounded-full">
              ¡Match confirmado!
            </span>
            <h2 className="text-sm font-bold text-neutral-950 mt-2">Sala de espera y coordinación</h2>
            <p className="text-[10px] text-neutral-600 leading-tight">Tu viaje con {selectedTrip.driverName} sale en unos minutos.</p>
          </div>

          {/* Real-time map representation snippet */}
          <div className="h-32 rounded-2xl overflow-hidden border border-slate-100 relative shadow-sm">
            <TripRouteMap
              originLat={selectedTrip.originLat}
              originLng={selectedTrip.originLng}
              destinationLat={selectedTrip.destinationLat}
              destinationLng={selectedTrip.destinationLng}
              height="128px"
            />
            <div className="absolute inset-0 bg-black/10 flex items-center justify-center pointer-events-none">
              <div className="bg-white px-4 py-2 rounded-2xl text-center shadow-lg border border-slate-100">
                <span className="text-[9px] uppercase text-neutral-600 font-extrabold block">Tu conductor viene en camino</span>
                <span className="text-sm font-extrabold font-mono text-primary">Est: 5 minutos</span>
              </div>
            </div>
          </div>

          {/* Logistics Chat Box */}
          <section className="bg-white rounded-2xl shadow-md border border-slate-100 overflow-hidden flex flex-col h-72">
            
            {/* Chat Driver profile banner */}
            <div className="bg-slate-50 border-b border-slate-100 p-3 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2">
                <img src={selectedTrip.driverAvatar} className="w-8 h-8 rounded-full object-cover" alt="Driver" />
                <div>
                  <h4 className="text-xs font-bold leading-tight">{selectedTrip.driverName}</h4>
                  <span className="text-[9px] text-secondary font-bold inline-block">Conductor en línea</span>
                </div>
              </div>
              <a href="tel:5555" className="p-1.5 bg-primary/10 hover:bg-primary/20 text-primary rounded-xl transition-colors">
                <Phone className="w-4 h-4 animate-bounce" />
              </a>
            </div>

            {/* Chat conversation area */}
            <div className="flex-1 p-3 overflow-y-auto space-y-3 h-48 scroll-smooth bg-slate-50/20">
              {chatMessages.map((msg, idx) => {
                const isUser = msg.senderId === 'user';
                return (
                  <div 
                    key={idx}
                    className={`flex flex-col max-w-[75%] ${isUser ? 'ml-auto items-end animate-slice-left' : 'mr-auto items-start animate-slice-right'}`}
                  >
                    <span className="text-[8px] text-neutral-600 mb-0.5 px-1 font-bold">{msg.senderName}</span>
                    <div className={`p-2.5 rounded-2xl text-xs ${
                      isUser 
                        ? 'bg-primary text-white rounded-tr-none shadow-xs' 
                        : 'bg-white text-slate-800 border border-slate-200 rounded-tl-none shadow-xs'
                    }`}>
                      <p className="leading-snug">{msg.text}</p>
                    </div>
                    <span className="text-[8px] text-neutral-600 mt-0.5 px-1 font-bold">{msg.timestamp}</span>
                  </div>
                );
              })}
              <div ref={chatBottomRef} />
            </div>

            {/* Chat Send Input */}
            <form onSubmit={handleSendMessage} className="p-2 border-t border-slate-100 flex gap-2 bg-white shrink-0">
              <input 
                type="text" 
                value={newMessageText}
                onChange={(e) => setNewMessageText(e.target.value)}
                placeholder="Escribe un mensaje de coordinación..."
                className="flex-grow text-xs border border-slate-300 rounded-xl px-3 py-2 outline-none focus:ring-2 focus:ring-primary focus:border-primary font-medium"
              />
              <button 
                type="submit"
                className="bg-primary text-white p-2 rounded-xl hover:bg-primary-700 transition-colors shrink-0"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </section>

          {/* Action to trigger Tracking simulation */}
          <button 
            onClick={handleStartJourney}
            className="w-full h-12 bg-secondary text-white font-bold rounded-xl shadow-md flex items-center justify-center gap-1.5 hover:bg-secondary-container hover:text-on-secondary-container transition-all"
          >
            <Car className="w-5 h-5" />
            <span>Iniciar viaje</span>
          </button>
        </div>
      )}

      {/* ----------------- STATE 5: SEGUIMIENTO DE VIAJE (TRACKING RUN) ----------------- */}
      {currentStep === 'tracking' && selectedTrip && (
        <div className="space-y-4 animate-fade-in text-neutral-900">
          
          {/* Header Action Bar */}
          <div className="bg-white p-4 rounded-2xl border border-slate-100 flex justify-between items-center shadow-sm">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-secondary animate-ping"></span>
              <h2 className="text-sm font-bold text-neutral-900">Seguimiento en vivo</h2>
            </div>
            <span className="text-xs font-mono font-bold text-primary bg-primary-50 px-2.5 py-1 rounded-full border border-primary-100">
              {Math.max(100 - tripProgress, 0) == 0 ? "¡Llegando!" : `Est: ${Math.max(30 - Math.floor(tripProgress*0.3), 1)} min`}
            </span>
          </div>

          {/* Interactive map with live route progress */}
          <div className="bg-white rounded-2xl border border-slate-100 overflow-hidden shadow-md relative">
            <TripRouteMap
              originLat={selectedTrip.originLat}
              originLng={selectedTrip.originLng}
              destinationLat={selectedTrip.destinationLat}
              destinationLng={selectedTrip.destinationLng}
              height="224px"
              progress={tripProgress}
            />

            {/* Simulated progress slider indicator with details */}
            <div className="p-4 space-y-3">
              <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden shadow-inner">
                <div 
                  className="bg-primary h-full rounded-full transition-all duration-1000"
                  style={{ width: `${tripProgress}%` }}
                />
              </div>

              <div className="flex justify-between text-[11px] font-bold text-neutral-600">
                <span>{selectedTrip.originName}</span>
                <span>{tripProgress}% recorrido</span>
                <span>{selectedTrip.destinationName}</span>
              </div>
            </div>
          </div>

          {/* Dynamic vehicle summary banner */}
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <img src={selectedTrip.driverAvatar} className="w-10 h-10 rounded-full object-cover border border-slate-200" alt="Driver" />
              <div>
                <span className="text-[10px] text-neutral-600 font-extrabold leading-none block">Conductor</span>
                <h4 className="text-xs font-bold mt-0.5">{selectedTrip.driverName}</h4>
                <p className="text-[10px] text-neutral-600 leading-none mt-1 font-semibold">{selectedTrip.vehicleName} • {selectedTrip.vehiclePlate}</p>
              </div>
            </div>
            
            {/* Interactive Safety SOS trigger */}
            <button 
              onClick={() => {
                setShowSOSOverlay(true);
                showToast('¡Modo de seguridad activado y resguardo en línea!', 'success');
              }}
              className="bg-error text-white p-3 rounded-xl shadow-md hover:bg-red-700 active:scale-95 transition-all flex items-center gap-1 shrink-0"
            >
              <Shield className="w-4.5 h-4.5 fill-white text-white" />
              <span className="text-xs font-bold">Z-SOS</span>
            </button>
          </div>

          {/* SOS Shield Protection overlay */}
          {showSOSOverlay && (
            <div className="fixed inset-0 bg-red-950/90 z-[350] flex items-center justify-center p-5 animated-fade-in backdrop-blur-xs">
              <div className="bg-white rounded-3xl p-6 text-center space-y-4 max-w-sm shadow-2xl relative">
                <div className="inline-flex w-14 h-14 bg-red-100 text-red-600 rounded-full items-center justify-center">
                  <Shield className="w-8 h-8 fill-red-600 text-red-600 animate-pulse" />
                </div>
                <h3 className="text-base font-bold text-red-900 leading-tight">Monitoreo seguro activado</h3>
                <p className="text-xs text-neutral-700 leading-relaxed">
                  RutaMate Secure está transmitiendo tus coordenadas GPS en tiempo real a tus contactos de confianza y a la central interna de protección de ruta. ¡Estás resguardado en todo momento!
                </p>
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 text-left text-[11px] text-slate-600 space-y-1">
                  <p>• Compartiendo con: <strong>Papá, amigos de universidad</strong></p>
                  <p>• Estado del chofer: <strong>Monitoreado (placas ABC-1234)</strong></p>
                </div>
                <button 
                  onClick={() => setShowSOSOverlay(false)}
                  className="w-full bg-slate-900 text-white font-bold py-2.5 rounded-xl text-xs hover:bg-slate-800 transition-colors"
                >
                  Entendido, estoy a salvo
                </button>
              </div>
            </div>
          )}

          {/* Action button to finish the ride and claim rewards */}
          <button 
            onClick={handleFinishJourney}
            className="w-full h-12 bg-primary text-white font-bold rounded-xl shadow-md flex items-center justify-center gap-1 hover:bg-primary-700 transition-all active:scale-95"
          >
            <CheckCircle className="w-5 h-5" />
            <span>Finalizar viaje</span>
          </button>
        </div>
      )}

      {/* ----------------- STATE 6: RESUMEN DE IMPACTO (MISIÓN CUMPLIDA) ----------------- */}
      {currentStep === 'finished' && selectedTrip && (
        <div className="space-y-6 animate-fade-in text-neutral-900 scroll-smooth">
          
          {/* Top trophy celebration vector */}
          <section className="text-center pt-4 space-y-3">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-secondary-container text-on-secondary-container rounded-full shadow-lg border-2 border-white animate-float">
              <CheckCircle className="w-10 h-10 fill-on-secondary-container text-on-secondary-container" />
            </div>
            
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-neutral-950">¡Misión cumplida, Carlos!</h1>
              <p className="text-sm font-semibold text-neutral-600 mt-1">Has finalizado tu viaje con éxito.</p>
            </div>
          </section>

          {/* Bento Grid: Achievements and Savings calculations */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            {/* Rewards Card */}
            <div className="bg-white rounded-2xl shadow-md p-5 border-2 border-secondary-container relative overflow-hidden flex flex-col justify-between text-center min-h-[140px]">
              <div className="absolute -top-4 -right-4 w-20 h-20 bg-secondary-container/20 rounded-full animate-pulse"></div>
              <span className="text-[10px] text-secondary font-bold uppercase tracking-wider block">Recompensa obtenida</span>
              
              <div className="flex items-center justify-center gap-2 mt-2">
                <Award className="w-8 h-8 text-secondary fill-secondary" />
                <span className="text-2xl font-black text-secondary">+{selectedTrip.pointsToEarn} EcoPuntos</span>
              </div>
              
              <p className="text-[10px] text-neutral-600 mt-3">
                ¡Sigue así para desbloquear tu próximo cupón de combustible o café en premios!
              </p>
            </div>

            {/* Savings financial card */}
            <div className="bg-white rounded-2xl shadow-sm p-4 border-l-4 border-primary border border-slate-100 flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-primary-50 flex items-center justify-center text-primary shrink-0 font-bold">
                $
              </div>
              <div>
                <h3 className="text-lg font-bold text-primary font-mono">$ 25.00</h3>
                <p className="text-[11px] text-neutral-600 font-semibold leading-none">Ahorraste en este viaje</p>
              </div>
            </div>

            {/* Savings Carbon Footprint offset calculation card */}
            <div className="bg-white rounded-2xl shadow-sm p-4 border-l-4 border-secondary border border-slate-100 flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-secondary-container/25 flex items-center justify-center text-secondary shrink-0">
                <Leaf className="w-5 h-5 fill-secondary" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-secondary font-mono">2.4kg CO2</h3>
                <p className="text-[11px] text-neutral-600 font-semibold leading-none">Evitaste hoy</p>
              </div>
            </div>

            {/* Social Impact statement card */}
            <div className="bg-tertiary-fixed text-on-tertiary-fixed-variant rounded-2xl p-4 shadow-xs flex flex-col gap-3">
              <div className="flex items-center gap-3">
                <div className="flex -space-x-3">
                  <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=80" className="w-8 h-8 rounded-full object-cover border-2 border-white shadow-inner" alt="User" />
                  <img src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=80" className="w-8 h-8 rounded-full object-cover border-2 border-white shadow-inner" alt="User" />
                  <img src="https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=80" className="w-8 h-8 rounded-full object-cover border-2 border-white shadow-inner" alt="User" />
                  <div className="w-8 h-8 bg-primary text-white text-[9px] font-bold rounded-full flex items-center justify-center border-2 border-white shadow-inner">+5k</div>
                </div>
                <div>
                  <h4 className="text-xs font-bold leading-tight">¡Eres un guardián!</h4>
                  <p className="text-[10px] opacity-90 leading-tight">Ya eres parte de los 5,000 guardianes del planeta.</p>
                </div>
              </div>

              <div className="bg-white/40 border border-white/50 backdrop-blur-xs px-2.5 py-1 rounded-full w-fit self-end text-[10px] font-bold text-neutral-900 shadow-3xs">
                Nivel: Eco-Expert
              </div>
            </div>
          </div>

          {/* Action trigger links returning home */}
          <div className="space-y-3 pt-2">
            <button 
              onClick={() => {
                setCurrentStep('search');
                setSelectedTrip(null);
              }}
              className="w-full h-12 bg-primary text-white font-bold rounded-xl shadow-md flex items-center justify-center gap-2 hover:bg-primary-700 transition-all active:scale-95"
            >
              <span>Volver al inicio</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button 
              onClick={() => showToast('¡Tu logro ecológico ha sido copiado al portapapeles para compartir con amigos!', 'success')}
              className="w-full h-12 border-2 border-primary text-primary hover:bg-primary-50 font-bold rounded-xl flex items-center justify-center gap-2 transition-all active:scale-95"
            >
              <span>Compartir logro</span>
              <Share2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
