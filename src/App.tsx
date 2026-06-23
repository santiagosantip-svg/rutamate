import React, { useState, useCallback } from 'react';
import { Shield, Sparkles, X, Check } from 'lucide-react';
import { MOCK_TRIPS, MOCK_CHALLENGES, getCoordsForLocation } from './data';
import { Trip, Challenge } from './types';

import HomeTab from './components/HomeTab';
import TripsTab from './components/TripsTab';
import MessagesTab from './components/MessagesTab';
import RewardsTab from './components/RewardsTab';
import ProfileTab from './components/ProfileTab';
import SplashScreen from './components/SplashScreen';
import AppShell from './components/layout/AppShell';
import { AppTab } from './components/layout/navItems';

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const handleSplashComplete = useCallback(() => setShowSplash(false), []);

  const [activeTab, setActiveTab] = useState<AppTab>('inicio');
  const [ecoPoints, setEcoPoints] = useState(450);
  const [streakDays, setStreakDays] = useState(4);
  const [challenges, setChallenges] = useState<Challenge[]>(MOCK_CHALLENGES);
  const [tripsList, setTripsList] = useState<Trip[]>(MOCK_TRIPS);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'info' | 'error'; visible: boolean } | null>(null);

  const showToast = (message: string, type: 'success' | 'info' | 'error' = 'info') => {
    setToast({ message, type, visible: true });
    setTimeout(() => {
      setToast(prev => prev ? { ...prev, visible: false } : null);
    }, 4500);
  };

  const handleCompleteTrip = (earnedPoints: number) => {
    setEcoPoints(prev => prev + earnedPoints);
    setChallenges(prev => prev.map(c => {
      if (c.id === 'ch-1') {
        const nextProgress = Math.min(c.progressCurrent + 1, c.progressTarget);
        if (nextProgress === c.progressTarget && c.progressCurrent < c.progressTarget) {
          setTimeout(() => {
            setEcoPoints(pts => pts + c.pointsReward);
            showToast(`¡Desafío semanal "Viaja 3 veces" completado! Recibiste +${c.pointsReward} EcoPuntos extra`, 'success');
          }, 1000);
        }
        return { ...c, progressCurrent: nextProgress };
      }
      return c;
    }));
    setStreakDays(prev => prev + 1);
  };

  const handlePublishRide = (newTrip: Partial<Trip>) => {
    const originCoords = newTrip.originLat != null && newTrip.originLng != null
      ? { lat: newTrip.originLat, lng: newTrip.originLng }
      : getCoordsForLocation(newTrip.originName ?? '');
    const destinationCoords = newTrip.destinationLat != null && newTrip.destinationLng != null
      ? { lat: newTrip.destinationLat, lng: newTrip.destinationLng }
      : getCoordsForLocation(newTrip.destinationName ?? '');

    const tripWithCoords: Trip = {
      ...(newTrip as Trip),
      originLat: originCoords.lat,
      originLng: originCoords.lng,
      destinationLat: destinationCoords.lat,
      destinationLng: destinationCoords.lng,
    };

    setTripsList(prev => [tripWithCoords, ...prev]);
    setEcoPoints(prev => prev + 30);
    setStreakDays(prev => prev + 1);
    setActiveTab('viajes');
  };

  const handleRedeemPoints = (pointsCost: number) => {
    setEcoPoints(prev => Math.max(prev - pointsCost, 0));
  };

  return (
    <div className="select-none font-sans overflow-x-hidden antialiased w-full max-w-[100vw]">
      {showSplash && <SplashScreen onComplete={handleSplashComplete} />}

      {toast && toast.visible && (
        <div className="fixed top-[4.75rem] left-4 right-4 z-[500] max-w-sm sm:max-w-md mx-auto animate-bounce md:left-auto md:right-6 md:max-w-[400px]">
          <div className={`p-4 rounded-2xl shadow-xl flex items-start gap-3 border ${
            toast.type === 'success'
              ? 'bg-secondary text-white border-secondary-container/20'
              : toast.type === 'error'
              ? 'bg-error text-white border-red-500/20'
              : 'bg-primary text-white border-primary-500/20'
          }`}>
            <span className="shrink-0 mt-0.5">
              {toast.type === 'success' ? (
                <Check className="w-5 h-5 bg-white/20 p-1 rounded-full text-white" />
              ) : (
                <Sparkles className="w-5 h-5 animate-spin" />
              )}
            </span>
            <div className="flex-1">
              <p className="text-xs sm:text-sm font-bold leading-tight">{toast.message}</p>
            </div>
            <button
              type="button"
              onClick={() => setToast(prev => prev ? { ...prev, visible: false } : null)}
              className="text-white/80 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      <AppShell
        activeTab={activeTab}
        onTabChange={setActiveTab}
        onNotificationClick={() => showToast('¡No tienes notificaciones pendientes! Tus rutas siguen programadas.', 'info')}
      >
        {activeTab === 'inicio' && (
          <HomeTab
            ecoPoints={ecoPoints}
            streakDays={streakDays}
            challenges={challenges}
            onSearchClick={() => setActiveTab('viajes')}
            onPublishRide={handlePublishRide}
            showToast={showToast}
          />
        )}

        {activeTab === 'viajes' && (
          <TripsTab
            availableTrips={tripsList}
            onCompleteTrip={handleCompleteTrip}
            showToast={showToast}
            userPoints={ecoPoints}
          />
        )}

        {activeTab === 'mensajes' && (
          <MessagesTab showToast={showToast} />
        )}

        {activeTab === 'premios' && (
          <RewardsTab
            userPoints={ecoPoints}
            onRedeemPoints={handleRedeemPoints}
            showToast={showToast}
          />
        )}

        {activeTab === 'perfil' && (
          <ProfileTab
            ecoPoints={ecoPoints}
            streakDays={streakDays}
            showToast={showToast}
          />
        )}
      </AppShell>
    </div>
  );
}
