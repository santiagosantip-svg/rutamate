import React, { useEffect, useState } from 'react';
import { Leaf } from 'lucide-react';

interface SplashScreenProps {
  onComplete: () => void;
}

export default function SplashScreen({ onComplete }: SplashScreenProps) {
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const exitTimer = setTimeout(() => setExiting(true), 2200);
    const doneTimer = setTimeout(() => onComplete(), 2800);
    return () => {
      clearTimeout(exitTimer);
      clearTimeout(doneTimer);
    };
  }, [onComplete]);

  return (
    <div
      className={`fixed inset-0 z-[600] flex flex-col items-center justify-center bg-[#fbf9f8] w-full splash-screen ${
        exiting ? 'splash-screen-exit' : ''
      }`}
      aria-hidden={exiting}
    >
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-24 -right-24 w-64 h-64 rounded-full bg-primary-50/80 blur-3xl splash-glow" />
        <div className="absolute -bottom-32 -left-20 w-72 h-72 rounded-full bg-secondary-container/30 blur-3xl splash-glow-delayed" />
      </div>

      <div className="relative flex flex-col items-center gap-5 px-8 splash-logo">
        <div className="relative splash-leaf-wrap">
          <div className="w-20 h-20 rounded-full bg-white shadow-lg border border-slate-100 flex items-center justify-center">
            <Leaf className="w-11 h-11 text-secondary fill-secondary splash-leaf" />
          </div>
          <span className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-primary animate-ping opacity-75" />
        </div>

        <div className="text-center space-y-1">
          <h1 className="text-3xl font-black tracking-tight text-neutral-900 font-sans splash-wordmark">
            Ruta<span className="text-primary">Mate</span>
          </h1>
          <p className="text-xs font-semibold text-neutral-600 splash-tagline">
            Movilidad compartida, impacto consciente
          </p>
        </div>

        <svg
          className="w-40 h-8 splash-route"
          viewBox="0 0 160 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden
        >
          <circle cx="12" cy="16" r="5" className="fill-primary" />
          <path
            d="M12 16 C 45 4, 75 28, 148 16"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            className="text-primary-500 splash-route-line"
          />
          <circle cx="148" cy="16" r="5" className="fill-secondary" />
        </svg>
      </div>
    </div>
  );
}
