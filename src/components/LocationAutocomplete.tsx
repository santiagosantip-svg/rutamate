import React, { useEffect, useRef, useState } from 'react';
import { MapPin, Loader2 } from 'lucide-react';
import { searchPlaces, GeocodeResult } from '../services/geocodeService';

interface LocationAutocompleteProps {
  value: string;
  onChange: (text: string) => void;
  onSelect: (result: { displayName: string; lat: number; lng: number }) => void;
  label: string;
  placeholder?: string;
  iconColor?: 'primary' | 'error';
  variant?: 'search' | 'publish';
}

export default function LocationAutocomplete({
  value,
  onChange,
  onSelect,
  label,
  placeholder,
  iconColor = 'primary',
  variant = 'search',
}: LocationAutocompleteProps) {
  const [suggestions, setSuggestions] = useState<GeocodeResult[]>([]);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [justSelected, setJustSelected] = useState(false);
  const [userActive, setUserActive] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (justSelected) {
      setJustSelected(false);
      return;
    }
    if (!userActive || value.trim().length < 3) {
      setSuggestions([]);
      setLoading(false);
      return;
    }

    const controller = new AbortController();
    setLoading(true);

    const timer = setTimeout(async () => {
      const results = await searchPlaces(value, controller.signal);
      setSuggestions(results);
      setLoading(false);
      if (results.length > 0) setOpen(true);
    }, 350);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [value, justSelected, userActive]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const handlePick = (result: GeocodeResult) => {
    setJustSelected(true);
    setUserActive(false);
    onChange(result.shortName);
    onSelect({ displayName: result.displayName, lat: result.lat, lng: result.lng });
    setOpen(false);
    setSuggestions([]);
  };

  const handleInputChange = (text: string) => {
    setUserActive(true);
    onChange(text);
  };

  const handleInputFocus = () => {
    setUserActive(true);
    if (suggestions.length > 0) setOpen(true);
  };

  const iconClass = iconColor === 'error' ? 'text-error' : 'text-primary';

  if (variant === 'publish') {
    return (
      <div className={`space-y-1 relative ${open || loading ? 'z-[100]' : 'z-0'}`} ref={containerRef}>
        <label className="text-xs font-bold text-neutral-700 block">{label}</label>
        <div className="relative">
          <input
            type="text"
            value={value}
            onChange={(e) => handleInputChange(e.target.value)}
            onFocus={handleInputFocus}
            placeholder={placeholder}
            className="w-full text-sm border border-slate-300 rounded-xl px-3 py-2 pr-9 focus:ring-2 focus:ring-secondary focus:border-secondary outline-none"
            autoComplete="off"
          />
          {loading && (
            <Loader2 className="w-4 h-4 text-neutral-400 animate-spin absolute right-3 top-2.5" />
          )}
        </div>
        {open && (
          <SuggestionList suggestions={suggestions} loading={loading} onPick={handlePick} />
        )}
      </div>
    );
  }

  return (
    <div className={`relative ${open || loading ? 'z-[100]' : 'z-0'}`} ref={containerRef}>
      <div className="flex items-center bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5">
        <MapPin className={`w-5 h-5 ${iconClass} flex-shrink-0 mr-2`} />
        <div className="flex-1">
          <span className="text-[9px] uppercase tracking-wider text-neutral-600 font-bold block">
            {label}
          </span>
          <input
            type="text"
            value={value}
            onChange={(e) => handleInputChange(e.target.value)}
            onFocus={handleInputFocus}
            placeholder={placeholder}
            className="bg-transparent border-none outline-none text-sm font-bold w-full text-neutral-900 p-0"
            autoComplete="off"
          />
        </div>
        {loading && <Loader2 className="w-4 h-4 text-neutral-400 animate-spin flex-shrink-0" />}
      </div>
      {open && (
        <SuggestionList suggestions={suggestions} loading={loading} onPick={handlePick} />
      )}
    </div>
  );
}

function SuggestionList({
  suggestions,
  loading,
  onPick,
}: {
  suggestions: GeocodeResult[];
  loading: boolean;
  onPick: (result: GeocodeResult) => void;
}) {
  return (
    <div className="absolute left-0 right-0 top-full mt-1 z-[600] bg-white border border-slate-200 rounded-xl shadow-xl max-h-60 overflow-y-auto">
      {loading && suggestions.length === 0 ? (
        <div className="px-3 py-3 text-xs text-neutral-500 font-semibold flex items-center gap-2">
          <Loader2 className="w-3.5 h-3.5 animate-spin" />
          Buscando lugares...
        </div>
      ) : suggestions.length === 0 ? (
        <div className="px-3 py-3 text-xs text-neutral-500 font-semibold">
          Sin resultados
        </div>
      ) : (
        suggestions.map((s, idx) => (
          <button
            key={`${s.lat}-${s.lng}-${idx}`}
            type="button"
            onClick={() => onPick(s)}
            className="w-full text-left px-3 py-2.5 hover:bg-slate-50 transition-colors flex items-start gap-2 border-b border-slate-100 last:border-b-0"
          >
            <MapPin className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
            <div className="min-w-0">
              <p className="text-xs font-bold text-neutral-900 leading-tight truncate">
                {s.shortName}
              </p>
              <p className="text-[10px] text-neutral-500 leading-tight truncate">
                {s.displayName}
              </p>
            </div>
          </button>
        ))
      )}
    </div>
  );
}
