import { Trip, Challenge, Reward, ChatSession } from './types';

export const KNOWN_LOCATIONS = {
  ciudadUniversitaria: { lat: 14.599, lng: -90.551 },
  centroHistorico: { lat: 14.558, lng: -90.733 },
  universidadValle: { lat: 14.599, lng: -90.514 },
  zonaPradera: { lat: 14.582, lng: -90.515 },
} as const;

export function getCoordsForLocation(name: string): { lat: number; lng: number } {
  const lower = name.toLowerCase();
  if (lower.includes('universidad del valle')) return KNOWN_LOCATIONS.universidadValle;
  if (lower.includes('zona pradera')) return KNOWN_LOCATIONS.zonaPradera;
  if (lower.includes('centro hist')) return KNOWN_LOCATIONS.centroHistorico;
  return KNOWN_LOCATIONS.ciudadUniversitaria;
}

export const USER_PROFILE = {
  name: "Carlos",
  fullName: "Carlos Mendoza",
  avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuBPRiE4XexVpt8aTP5ko5pVR7EKKixlf3d5IVgtIrDNtoI48Ey-YCxMmhJIzTTx7tCcUujkIA_UuLlpKdnKsWx432UnuOH-6n3sIQ967EHKSocUZytIgSFgjMxYMfqo-sPNnzjRimyN5GWzB0xH3yPYaTGSJs5Z5UN_nV4XncJDWjzFl-zX38BQ55LTUyS0JHJ8rVs2k7YU5oSlBjiZRCA0DR5iP0hn2CBdinCZoYFHmK88xikKmfNbebiRBfQjz41wKJcKhejPgHf6",
  levelName: "Guardián Eco",
  ecoPoints: 450,
  streakDays: 4,
  location: "Ciudad de Guatemala",
  nextLevel: "Eco-Expert",
  nextLevelProgress: 85,
  co2Avoided: 12.5,
  sharedTripsCount: 124,
  totalSavings: 350.00
};

export const MOCK_TRIPS: Trip[] = [
  {
    id: "trip-carlos",
    driverName: "Carlos Mendoza",
    driverAvatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuBhulw7lt8lWefINt2HbeyR0OhkX4kyE9UbCH-xQKKn35R9-I7mC5ZgODQYrArBLAp7uLPwkKxScCydaBHvJzZyZza8kd9qOKVVHIjwnHg9-_FiBA2zJvIrUsJ7vgpuzpKvlsVMUr22mF1huqEln3XJMRxedoccMZ09473Nv0R2K3m3x50pVKE2Uys71QeUgbf1cNWIEUB7wwBk6YztMPMZfkx8FtUh8umnxlLzsSWUKP7r7IKupLDeAvnyZa--dWySRR4e2lNYPYqW",
    driverRating: 4.9,
    totalTrips: 124,
    pointsToEarn: 15,
    originName: "Ciudad Universitaria",
    originSub: "Puerta Principal",
    originLat: KNOWN_LOCATIONS.ciudadUniversitaria.lat,
    originLng: KNOWN_LOCATIONS.ciudadUniversitaria.lng,
    destinationName: "Centro Histórico",
    destinationSub: "Plaza Central",
    destinationLat: KNOWN_LOCATIONS.centroHistorico.lat,
    destinationLng: KNOWN_LOCATIONS.centroHistorico.lng,
    departureTime: "18:15",
    arrivalTime: "18:45",
    vehicleName: "Toyota Corolla",
    vehicleColor: "Gris",
    vehiclePlate: "ABC-1234",
    vehicleImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuAdwMZclNmyfGx5_cq3QxZmtiZPe7Tab4Ow2uomWFOu9ieoMNBFhJS4hKzLgRUMcZdN_FhEJ3DdBxEjG5_ketp-16uiFQ-4cFYKGYD8RE1uts5FeZKxIocLkN7R7BnNa42mp7fvq64W2MYhirg3jq8hQx03lk694lB1QJY5utKEEDqcSeEhZJ7RUmV4PnBGqn27be2rI1CVqw3bh-IOJbnKuG6upe-4hIGPIUnQ09pFGwOlKZr-H-M89MhCgZZCSqZk7pJDdC6TGAmu",
    seatsFree: 2,
    totalSeats: 4,
    pricePerPerson: 15.00, // Matching the details screen value $15.00!
    verified: true,
    memberSince: "Julio, 2023",
    circleLevel: "Nivel Oro",
    preferences: ["No fumar", "Mascotas ok", "Música variada", "Platicador"],
    features: ["Aire acond.", "Baúl disp."]
  },
  {
    id: "trip-elena",
    driverName: "Elena Ramos",
    driverAvatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuDGnl-x8KzkB3Z2DZWJPumfck0XJaa_seWW7Sl9YXvzKR2WPHbHsm7NaE-2_lD--lpTEUqKaOO1wXHu_cLJUfN1ePgpm8KNMBrCiLFQ0RNYiizzAEhjAkwRkacoIRmB0mYIdS7rBLX_kPUHcYE16Sufn2KrQm0T2XLeCxsCo4Ui6NSIo2TJLPxBDGMgJQy9lypIs_GSc4deChh3g_mR774tWB-Z7mLanMTwr28lOiQJ3ScRzwYOmcyqxy1YCA3B13rgAWSE6djvA0H0",
    driverRating: 4.8,
    totalTrips: 86,
    pointsToEarn: 20,
    originName: "Ciudad Universitaria",
    originSub: "Facultad de Derecho",
    originLat: KNOWN_LOCATIONS.ciudadUniversitaria.lat,
    originLng: KNOWN_LOCATIONS.ciudadUniversitaria.lng,
    destinationName: "Centro Histórico",
    destinationSub: "Bellas Artes",
    destinationLat: KNOWN_LOCATIONS.centroHistorico.lat,
    destinationLng: KNOWN_LOCATIONS.centroHistorico.lng,
    departureTime: "18:30",
    arrivalTime: "19:10",
    vehicleName: "Kia Rio",
    vehicleColor: "Azul marino",
    vehiclePlate: "XYZ-9876",
    vehicleImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuAdwMZclNmyfGx5_cq3QxZmtiZPe7Tab4Ow2uomWFOu9ieoMNBFhJS4hKzLgRUMcZdN_FhEJ3DdBxEjG5_ketp-16uiFQ-4cFYKGYD8RE1uts5FeZKxIocLkN7R7BnNa42mp7fvq64W2MYhirg3jq8hQx03lk694lB1QJY5utKEEDqcSeEhZJ7RUmV4PnBGqn27be2rI1CVqw3bh-IOJbnKuG6upe-4hIGPIUnQ09pFGwOlKZr-H-M89MhCgZZCSqZk7pJDdC6TGAmu",
    seatsFree: 1, // "¡Último asiento!"
    totalSeats: 3,
    pricePerPerson: 12.00,
    verified: true,
    memberSince: "Noviembre, 2024",
    circleLevel: "Nivel Plata",
    preferences: ["No fumar", "Música variada", "Puntualidad"],
    features: ["Aire acond."]
  },
  {
    id: "trip-roberto",
    driverName: "Roberto Gómez",
    driverAvatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuAX7u7rf07yXP3ZoElUSCX0Dh4cHlMeWpPJIEsAsOGgfh9bN2nXr7F2W_yP4oKrBjuIXcag7Cs_z4NrWO8wxH8RyaB-KI5RDwAfYtP8iPN80ELLjqnVMNHGOvs9QLCoCn5j7excF0gjjgxc11Ax1CORlmIpwA7m8G7Y3FE_0hyH0sZ5UPNxhJr4KYaS-Livyx_hVPCVTuRUgbakySCwcI_4P7cw-lRpFauXut2e5WBjodHxaccg2ZzPFc-S1DueW7MyE5xulmJRrlke",
    driverRating: 4.7,
    totalTrips: 42,
    pointsToEarn: 10,
    originName: "Universidad del Valle",
    originSub: "Edificio J",
    originLat: KNOWN_LOCATIONS.universidadValle.lat,
    originLng: KNOWN_LOCATIONS.universidadValle.lng,
    destinationName: "Zona Pradera",
    destinationSub: "Torre 3",
    destinationLat: KNOWN_LOCATIONS.zonaPradera.lat,
    destinationLng: KNOWN_LOCATIONS.zonaPradera.lng,
    departureTime: "17:45",
    arrivalTime: "18:20",
    vehicleName: "Honda Civic",
    vehicleColor: "Rojo fuego",
    vehiclePlate: "M-551FFD",
    vehicleImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuAdwMZclNmyfGx5_cq3QxZmtiZPe7Tab4Ow2uomWFOu9ieoMNBFhJS4hKzLgRUMcZdN_FhEJ3DdBxEjG5_ketp-16uiFQ-4cFYKGYD8RE1uts5FeZKxIocLkN7R7BnNa42mp7fvq64W2MYhirg3jq8hQx03lk694lB1QJY5utKEEDqcSeEhZJ7RUmV4PnBGqn27be2rI1CVqw3bh-IOJbnKuG6upe-4hIGPIUnQ09pFGwOlKZr-H-M89MhCgZZCSqZk7pJDdC6TGAmu",
    seatsFree: 3,
    totalSeats: 4,
    pricePerPerson: 10.00,
    verified: true,
    memberSince: "Marzo, 2025",
    circleLevel: "Amigos de Amigos",
    preferences: ["Platicador", "Música rock", "Mascotas ok"],
    features: ["Aire acond.", "Baúl disp."]
  }
];

export const MOCK_CHALLENGES: Challenge[] = [
  {
    id: "ch-1",
    title: "Viaja 3 veces esta semana",
    progressCurrent: 2,
    progressTarget: 3,
    pointsReward: 50,
    category: "weekly"
  },
  {
    id: "ch-2",
    title: "Primer viaje grupal",
    progressCurrent: 0,
    progressTarget: 1,
    pointsReward: 100,
    category: "achievement"
  },
  {
    id: "ch-3",
    title: "Mantén tu racha verde",
    progressCurrent: 4,
    progressTarget: 5,
    pointsReward: 30,
    category: "weekly"
  }
];

export const MOCK_REWARDS: Reward[] = [
  {
    id: "rew-premium",
    title: "50% desc. en tus próximos 3 viajes",
    pointsCost: 1500,
    category: "todos",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuChSxQfG6juzrEnyX_uLYNeKYyFOA67mKdbtmduilC1sH2ISOndJEuUgkjt32v73uF568kgkbdeU9hCJ0xt3zLXKwszfOQ3LpYmRxmMSkIJFCbt7F928FCk4EIA7XzsIFpj8ZamLpbhGvA3L2U1MHjw-4hJ21E209f-5FvUatRSk5TUVQF4N0E5Tl8BNDj8JAL1EMQQZyKDs2lVYJSSmjQmnsPdfacG_x2LmG2Qeg7K3CCfBsGWjnYJyFlgODqPYygCnyEFmZHQtv11",
    provider: "Socio RutaMate Premium",
    description: "Válido para cualquier viaje nacional de carpooling. Ahórrate la mitad de tu contribución obligatoria."
  },
  {
    id: "rew-gas",
    title: "$10 desc. en estaciones de gas",
    pointsCost: 500,
    category: "transporte",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuChSxQfG6juzrEnyX_uLYNeKYyFOA67mKdbtmduilC1sH2ISOndJEuUgkjt32v73uF568kgkbdeU9hCJ0xt3zLXKwszfOQ3LpYmRxmMSkIJFCbt7F928FCk4EIA7XzsIFpj8ZamLpbhGvA3L2U1MHjw-4hJ21E209f-5FvUatRSk5TUVQF4N0E5Tl8BNDj8JAL1EMQQZyKDs2lVYJSSmjQmnsPdfacG_x2LmG2Qeg7K3CCfBsGWjnYJyFlgODqPYygCnyEFmZHQtv11", // Standard beautiful placeholder
    provider: "EcoEstaciones Puma",
    description: "Cupón de descuento directo para canjear en cualquier sucursal Puma autorizada."
  },
  {
    id: "rew-coffee",
    title: "Café gratis en BeanStreet",
    pointsCost: 1200,
    category: "alimentos",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuChSxQfG6juzrEnyX_uLYNeKYyFOA67mKdbtmduilC1sH2ISOndJEuUgkjt32v73uF568kgkbdeU9hCJ0xt3zLXKwszfOQ3LpYmRxmMSkIJFCbt7F928FCk4EIA7XzsIFpj8ZamLpbhGvA3L2U1MHjw-4hJ21E209f-5FvUatRSk5TUVQF4N0E5Tl8BNDj8JAL1EMQQZyKDs2lVYJSSmjQmnsPdfacG_x2LmG2Qeg7K3CCfBsGWjnYJyFlgODqPYygCnyEFmZHQtv11",
    provider: "BeanStreet Coffee",
    description: "Disfruta un capuchino o tinto artesanal elaborado por baristas profesionales. ¡Sabor sustentable!"
  },
  {
    id: "rew-tree",
    title: "Planta un árbol a tu nombre",
    pointsCost: 800,
    category: "eco",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuChSxQfG6juzrEnyX_uLYNeKYyFOA67mKdbtmduilC1sH2ISOndJEuUgkjt32v73uF568kgkbdeU9hCJ0xt3zLXKwszfOQ3LpYmRxmMSkIJFCbt7F928FCk4EIA7XzsIFpj8ZamLpbhGvA3L2U1MHjw-4hJ21E209f-5FvUatRSk5TUVQF4N0E5Tl8BNDj8JAL1EMQQZyKDs2lVYJSSmjQmnsPdfacG_x2LmG2Qeg7K3CCfBsGWjnYJyFlgODqPYygCnyEFmZHQtv11",
    provider: "Fundación Sembrando Futuro",
    description: "Plantamos un pino u ocote nativo en zonas de cuencas críticas con certificado oficial y tracking GPS de tu árbol."
  },
  {
    id: "rew-market",
    title: "Tarjeta regalo $20 Market",
    pointsCost: 2000,
    category: "servicios",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuChSxQfG6juzrEnyX_uLYNeKYyFOA67mKdbtmduilC1sH2ISOndJEuUgkjt32v73uF568kgkbdeU9hCJ0xt3zLXKwszfOQ3LpYmRxmMSkIJFCbt7F928FCk4EIA7XzsIFpj8ZamLpbhGvA3L2U1MHjw-4hJ21E209f-5FvUatRSk5TUVQF4N0E5Tl8BNDj8JAL1EMQQZyKDs2lVYJSSmjQmnsPdfacG_x2LmG2Qeg7K3CCfBsGWjnYJyFlgODqPYygCnyEFmZHQtv11",
    provider: "Súper EcoMarket",
    description: "Válido para compras de alimentos orgánicos y productos biodegradables para el cuidado del hogar."
  }
];

export const MOCK_CHATS: ChatSession[] = [
  {
    id: "chat-carlos",
    partnerName: "Carlos Mendoza",
    partnerAvatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuBhulw7lt8lWefINt2HbeyR0OhkX4kyE9UbCH-xQKKn35R9-I7mC5ZgODQYrArBLAp7uLPwkKxScCydaBHvJzZyZza8kd9qOKVVHIjwnHg9-_FiBA2zJvIrUsJ7vgpuzpKvlsVMUr22mF1huqEln3XJMRxedoccMZ09473Nv0R2K3m3x50pVKE2Uys71QeUgbf1cNWIEUB7wwBk6YztMPMZfkx8FtUh8umnxlLzsSWUKP7r7IKupLDeAvnyZa--dWySRR4e2lNYPYqW",
    lastMessage: "¡Hola! Estoy por salir, te veo en la Puerta Principal en 10 minutos.",
    timestamp: "18:05",
    unread: true,
    messages: [
      { senderId: 'driver', senderName: "Carlos Mendoza", text: "Hola Carlos, ¿cómo estás?", timestamp: "18:00" },
      { senderId: 'user', senderName: "Carlos", text: "Hola tocayo. Todo bien. ¿A qué hora sales aproximadamente?", timestamp: "18:02" },
      { senderId: 'driver', senderName: "Carlos Mendoza", text: "¡Hola! Estoy por salir, te veo en la Puerta Principal en 10 minutos.", timestamp: "18:05" },
    ]
  },
  {
    id: "chat-elena",
    partnerName: "Elena Ramos",
    partnerAvatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuDGnl-x8KzkB3Z2DZWJPumfck0XJaa_seWW7Sl9YXvzKR2WPHbHsm7NaE-2_lD--lpTEUqKaOO1wXHu_cLJUfN1ePgpm8KNMBrCiLFQ0RNYiizzAEhjAkwRkacoIRmB0mYIdS7rBLX_kPUHcYE16Sufn2KrQm0T2XLeCxsCo4Ui6NSIo2TJLPxBDGMgJQy9lypIs_GSc4deChh3g_mR774tWB-Z7mLanMTwr28lOiQJ3ScRzwYOmcyqxy1YCA3B13rgAWSE6djvA0H0",
    lastMessage: "Gracias por unirte al viaje, ¡nos vemos pronto!",
    timestamp: "Ayer",
    unread: false,
    messages: [
      { senderId: 'driver', senderName: "Elena Ramos", text: "Ya estoy saliendo de la facultad.", timestamp: "Ayer 18:25" },
      { senderId: 'user', senderName: "Carlos", text: "Perfecto Elena, voy para allá en bici.", timestamp: "Ayer 18:27" },
      { senderId: 'driver', senderName: "Elena Ramos", text: "Gracias por unirte al viaje, ¡nos vemos pronto!", timestamp: "Ayer 18:28" },
    ]
  }
];
