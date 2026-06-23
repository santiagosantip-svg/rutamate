import { Home, Car, MessageSquare, Award, User, LucideIcon } from 'lucide-react';

export type AppTab = 'inicio' | 'viajes' | 'mensajes' | 'premios' | 'perfil';

export interface NavItem {
  id: AppTab;
  label: string;
  shortLabel: string;
  icon: LucideIcon;
  showBadge?: boolean;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'inicio', label: 'Inicio', shortLabel: 'Inicio', icon: Home },
  { id: 'viajes', label: 'Viajes', shortLabel: 'Viajes', icon: Car },
  { id: 'mensajes', label: 'Mensajes', shortLabel: 'Mensajes', icon: MessageSquare, showBadge: true },
  { id: 'premios', label: 'Premios', shortLabel: 'Premios', icon: Award },
  { id: 'perfil', label: 'Mi perfil', shortLabel: 'Perfil', icon: User },
];
