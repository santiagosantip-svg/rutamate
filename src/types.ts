export interface Trip {
  id: string;
  driverName: string;
  driverAvatar: string;
  driverRating: number;
  totalTrips: number;
  pointsToEarn: number;
  originName: string;
  originSub: string;
  originLat: number;
  originLng: number;
  destinationName: string;
  destinationSub: string;
  destinationLat: number;
  destinationLng: number;
  departureTime: string;
  arrivalTime: string;
  vehicleName: string;
  vehicleColor: string;
  vehiclePlate: string;
  vehicleImage: string;
  seatsFree: number;
  totalSeats: number;
  pricePerPerson: number;
  verified: boolean;
  memberSince: string;
  circleLevel: string; // e.g. "Nivel Oro", "Nivel Plata", "Círculo Empresa"
  preferences: string[]; // e.g. ["No fumar", "Mascotas ok", "Música variada", "Platicador"]
  features: string[]; // e.g. ["Aire acond.", "Baúl disp."]
}

export interface Challenge {
  id: string;
  title: string;
  progressCurrent: number;
  progressTarget: number;
  pointsReward: number;
  category: 'weekly' | 'achievement';
}

export interface Reward {
  id: string;
  title: string;
  pointsCost: number;
  category: 'todos' | 'transporte' | 'alimentos' | 'servicios' | 'eco';
  image: string;
  provider: string;
  description: string;
}

export interface Message {
  senderId: 'user' | 'driver' | 'system';
  senderName: string;
  text: string;
  timestamp: string;
}

export interface ChatSession {
  id: string;
  partnerName: string;
  partnerAvatar: string;
  lastMessage: string;
  timestamp: string;
  unread: boolean;
  messages: Message[];
}

export type ActiveTripLifecycle = 'none' | 'detalles' | 'confirmar' | 'waitroom' | 'tracking' | 'finished';
