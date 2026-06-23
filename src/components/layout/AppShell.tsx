import React from 'react';
import { Bell } from 'lucide-react';
import { NAV_ITEMS, AppTab } from './navItems';

interface AppShellProps {
  activeTab: AppTab;
  onTabChange: (tab: AppTab) => void;
  onNotificationClick: () => void;
  children: React.ReactNode;
}

function LeafIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 3.5.5 9.5A7 7 0 0 1 11 20z" />
      <path d="M19 2c-2.26 4.33-5.27 7.14-8 10" />
    </svg>
  );
}

export default function AppShell({
  activeTab,
  onTabChange,
  onNotificationClick,
  children,
}: AppShellProps) {
  return (
    <div className="min-h-screen w-full max-w-[100vw] overflow-x-hidden bg-[#fbf9f8] relative md:flex">
      <div
        className="hidden lg:block fixed inset-0 -z-10 bg-gradient-to-br from-primary-50/30 via-[#fbf9f8] to-secondary-container/10 pointer-events-none"
        aria-hidden
      />

      {/* Sidebar — sticky en tablet (md), fixed en desktop (lg+) */}
      <aside className="hidden md:flex md:w-56 md:shrink-0 md:sticky md:top-0 md:h-screen md:z-30 lg:fixed lg:left-0 lg:top-0 lg:w-64 lg:h-screen flex-col border-r border-slate-100 bg-white z-30">
        <div className="px-5 py-5 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <LeafIcon className="w-6 h-6 text-secondary fill-secondary" />
            <span className="text-lg font-black text-neutral-900">
              Ruta<span className="text-primary">Mate</span>
            </span>
          </div>
          <p className="text-[10px] text-neutral-600 mt-1 font-semibold hidden lg:block">
            Movilidad compartida sustentable
          </p>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {NAV_ITEMS.map(({ id, label, icon: Icon, showBadge }) => {
            const isActive = activeTab === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => onTabChange(id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition-all relative ${
                  isActive
                    ? 'bg-primary-50 text-primary'
                    : 'text-neutral-600 hover:bg-slate-50 hover:text-neutral-900'
                }`}
              >
                <Icon className={`w-5 h-5 shrink-0 ${isActive ? 'text-primary' : ''}`} />
                <span>{label}</span>
                {showBadge && (
                  <span className="absolute right-3 w-2 h-2 bg-error rounded-full" />
                )}
              </button>
            );
          })}
        </nav>

        <div className="px-5 py-4 border-t border-slate-100 shrink-0">
          <div className="flex items-center gap-1.5 text-xs font-bold text-secondary">
            <span className="w-2 h-2 bg-secondary rounded-full animate-pulse" />
            <span>En línea</span>
          </div>
        </div>
      </aside>

      {/* Área principal — padding-left en lg+ compensa sidebar fijo sin desbordar */}
      <div className="flex-1 flex flex-col min-w-0 w-full max-w-full overflow-x-hidden lg:pl-64">
        <header className="fixed top-0 left-0 right-0 z-40 bg-white border-b border-slate-100 shadow-xs md:left-56 lg:left-64">
          <div className="flex items-center justify-between px-3 sm:px-4 md:px-5 lg:px-8 xl:px-10 py-3">
            <div className="flex items-center gap-2 md:hidden">
              <LeafIcon className="w-5 h-5 text-secondary fill-secondary animate-pulse" />
              <h1 className="text-base font-black text-neutral-900">
                Ruta<span className="text-primary">Mate</span>
              </h1>
            </div>

            <div className="hidden md:block">
              <h2 className="text-sm lg:text-base font-bold text-neutral-900">
                {NAV_ITEMS.find((n) => n.id === activeTab)?.label ?? 'RutaMate'}
              </h2>
            </div>

            <div className="flex items-center gap-2 ml-auto">
              <button
                type="button"
                onClick={onNotificationClick}
                className="p-1.5 hover:bg-slate-50 rounded-full text-neutral-600 transition-colors"
                aria-label="Notificaciones"
              >
                <Bell className="w-4 h-4 md:w-5 md:h-5" />
              </button>
              <div className="flex items-center gap-1 text-[11px] md:text-xs font-bold text-secondary bg-secondary-container/25 px-2 py-0.5 rounded-full">
                <span className="w-1.5 h-1.5 bg-secondary rounded-full" />
                <span>Online</span>
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 min-w-0 max-w-full px-3 sm:px-4 md:px-4 lg:px-8 xl:px-10 pt-[4.25rem] pb-20 md:pb-6 overflow-x-hidden">
          {children}
        </main>
      </div>

      {/* Bottom nav — solo móvil */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-slate-100 py-1 flex justify-around items-center shadow-lg safe-area-pb">
        {NAV_ITEMS.map(({ id, shortLabel, icon: Icon, showBadge }) => {
          const isActive = activeTab === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => onTabChange(id)}
              className={`flex flex-col items-center justify-center py-1 px-2 sm:px-3 rounded-xl transition-all duration-300 relative min-w-[56px] ${
                isActive
                  ? 'text-primary bg-primary-50 font-bold'
                  : 'text-neutral-600 hover:text-primary'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="text-[10px] mt-0.5 leading-none">{shortLabel}</span>
              {showBadge && (
                <span className="absolute top-1 right-2 w-1.5 h-1.5 bg-error rounded-full animate-ping" />
              )}
            </button>
          );
        })}
      </nav>
    </div>
  );
}
