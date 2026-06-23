import React, { useEffect, useRef, useState } from 'react';
import { Calendar, Clock, ChevronLeft, ChevronRight } from 'lucide-react';

interface DateTimePickerProps {
  value: string;
  onChange: (display: string, date: Date) => void;
  mode?: 'datetime' | 'time';
  variant?: 'search' | 'publish';
}

const MONTHS = [
  'Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun',
  'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic',
];
const WEEKDAYS = ['D', 'L', 'M', 'M', 'J', 'V', 'S'];
const HOURS = Array.from({ length: 24 }, (_, i) => i);
const MINUTES = [0, 15, 30, 45];

function isSameDay(a: Date, b: Date): boolean {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

function pad(n: number): string {
  return n.toString().padStart(2, '0');
}

function formatDisplay(date: Date, mode: 'datetime' | 'time'): string {
  const time = `${pad(date.getHours())}:${pad(date.getMinutes())}`;
  if (mode === 'time') return time;

  const today = new Date();
  if (isSameDay(date, today)) return `Hoy, ${time}`;
  return `${date.getDate()} ${MONTHS[date.getMonth()]}, ${time}`;
}

export default function DateTimePicker({
  value,
  onChange,
  mode = 'datetime',
  variant = 'search',
}: DateTimePickerProps) {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<Date>(new Date());
  const [viewMonth, setViewMonth] = useState<Date>(() => {
    const d = new Date();
    return new Date(d.getFullYear(), d.getMonth(), 1);
  });

  const containerRef = useRef<HTMLDivElement>(null);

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

  const commit = (next: Date) => {
    setSelected(next);
    onChange(formatDisplay(next, mode), next);
  };

  const handleSelectDay = (day: number) => {
    const next = new Date(
      viewMonth.getFullYear(),
      viewMonth.getMonth(),
      day,
      selected.getHours(),
      selected.getMinutes(),
    );
    commit(next);
  };

  const handleSelectHour = (hour: number) => {
    const next = new Date(selected);
    next.setHours(hour);
    commit(next);
  };

  const handleSelectMinute = (minute: number) => {
    const next = new Date(selected);
    next.setMinutes(minute);
    commit(next);
  };

  const changeMonth = (delta: number) => {
    setViewMonth((prev) => new Date(prev.getFullYear(), prev.getMonth() + delta, 1));
  };

  const firstWeekday = new Date(viewMonth.getFullYear(), viewMonth.getMonth(), 1).getDay();
  const daysInMonth = new Date(viewMonth.getFullYear(), viewMonth.getMonth() + 1, 0).getDate();
  const today = new Date();

  const trigger =
    variant === 'publish' ? (
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="w-full text-sm border border-slate-300 rounded-xl px-3 py-2 focus:ring-2 focus:ring-secondary focus:border-secondary outline-none text-center font-semibold flex items-center justify-center gap-1.5 bg-white"
      >
        {mode === 'time' ? <Clock className="w-3.5 h-3.5 text-neutral-500" /> : <Calendar className="w-3.5 h-3.5 text-neutral-500" />}
        <span>{value}</span>
      </button>
    ) : (
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="w-full flex items-center bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-left"
      >
        <Calendar className="w-4.5 h-4.5 text-neutral-600 mr-2 flex-shrink-0" />
        <div className="flex-1">
          <span className="text-[9px] uppercase tracking-wider text-neutral-600 font-bold block">
            Día y hora
          </span>
          <span className="text-xs font-bold text-neutral-900">{value}</span>
        </div>
      </button>
    );

  return (
    <div className="relative" ref={containerRef}>
      {trigger}
      {open && (
        <div className="absolute left-0 right-0 top-full mt-1 z-[600] bg-white border border-slate-200 rounded-2xl shadow-xl p-3 space-y-3 min-w-[260px]">
          {mode === 'datetime' && (
            <>
              <div className="flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => changeMonth(-1)}
                  className="p-1.5 hover:bg-slate-100 rounded-lg text-neutral-600"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <span className="text-xs font-bold text-neutral-900">
                  {MONTHS[viewMonth.getMonth()]} {viewMonth.getFullYear()}
                </span>
                <button
                  type="button"
                  onClick={() => changeMonth(1)}
                  className="p-1.5 hover:bg-slate-100 rounded-lg text-neutral-600"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-7 gap-1">
                {WEEKDAYS.map((d, i) => (
                  <span
                    key={i}
                    className="text-[10px] font-bold text-neutral-400 text-center py-1"
                  >
                    {d}
                  </span>
                ))}
                {Array.from({ length: firstWeekday }).map((_, i) => (
                  <span key={`empty-${i}`} />
                ))}
                {Array.from({ length: daysInMonth }).map((_, i) => {
                  const day = i + 1;
                  const dayDate = new Date(viewMonth.getFullYear(), viewMonth.getMonth(), day);
                  const isSelected = isSameDay(dayDate, selected);
                  const isToday = isSameDay(dayDate, today);
                  return (
                    <button
                      key={day}
                      type="button"
                      onClick={() => handleSelectDay(day)}
                      className={`text-xs h-8 rounded-lg font-semibold transition-colors ${
                        isSelected
                          ? 'bg-primary text-white'
                          : isToday
                          ? 'bg-primary-50 text-primary'
                          : 'text-neutral-700 hover:bg-slate-100'
                      }`}
                    >
                      {day}
                    </button>
                  );
                })}
              </div>

              <div className="h-[1px] bg-slate-100" />
            </>
          )}

          <div className="space-y-2">
            <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-wider text-neutral-500 font-bold">
              <Clock className="w-3.5 h-3.5" />
              Hora
            </div>
            <div className="flex items-center gap-2">
              <select
                value={selected.getHours()}
                onChange={(e) => handleSelectHour(Number(e.target.value))}
                className="flex-1 text-sm font-bold border border-slate-200 rounded-lg px-2 py-1.5 outline-none focus:ring-2 focus:ring-primary bg-white"
              >
                {HOURS.map((h) => (
                  <option key={h} value={h}>
                    {pad(h)}
                  </option>
                ))}
              </select>
              <span className="font-bold text-neutral-400">:</span>
              <select
                value={MINUTES.includes(selected.getMinutes()) ? selected.getMinutes() : MINUTES[0]}
                onChange={(e) => handleSelectMinute(Number(e.target.value))}
                className="flex-1 text-sm font-bold border border-slate-200 rounded-lg px-2 py-1.5 outline-none focus:ring-2 focus:ring-primary bg-white"
              >
                {MINUTES.map((m) => (
                  <option key={m} value={m}>
                    {pad(m)}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setOpen(false)}
            className="w-full h-9 bg-primary text-white text-xs font-bold rounded-xl hover:bg-primary-700 transition-colors"
          >
            Listo
          </button>
        </div>
      )}
    </div>
  );
}
