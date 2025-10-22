export interface PickleballField {
  id: string;
  name: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  numberOfCourts: number;
  indoor: boolean;
  lighting: boolean;
  surface: 'concrete' | 'asphalt' | 'sport-court' | 'wood';
  amenities: string[];
  rating: number;
  isPublic: boolean;
}

export interface PickleballGame {
  id: string;
  fieldId: string;
  date: string;
  time: string;
  duration: number;
  skillLevel: 'beginner' | 'intermediate' | 'advanced' | 'open';
  maxPlayers: number;
  currentPlayers: number;
  format: 'singles' | 'doubles' | 'mixed-doubles';
  status: 'open' | 'full' | 'cancelled' | 'completed';
  organizer: string;
}

export interface Player {
  id: string;
  name: string;
  email: string;
  skillLevel: 'beginner' | 'intermediate' | 'advanced';
  gamesPlayed: number;
  rating: number;
  preferredFormat: 'singles' | 'doubles' | 'mixed-doubles';
}

export const mockFields: PickleballField[] = [
  {
    id: 'field-1',
    name: 'Sunset Park Pickleball Courts',
    address: '123 Park Avenue',
    city: 'San Francisco',
    state: 'CA',
    zipCode: '94102',
    numberOfCourts: 6,
    indoor: false,
    lighting: true,
    surface: 'sport-court',
    amenities: ['Restrooms', 'Water Fountain', 'Parking', 'Spectator Seating'],
    rating: 4.5,
    isPublic: true,
  },
  {
    id: 'field-2',
    name: 'Downtown Recreation Center',
    address: '456 Main Street',
    city: 'San Francisco',
    state: 'CA',
    zipCode: '94103',
    numberOfCourts: 4,
    indoor: true,
    lighting: true,
    surface: 'wood',
    amenities: ['Restrooms', 'Locker Rooms', 'Pro Shop', 'Parking'],
    rating: 4.8,
    isPublic: false,
  },
  {
    id: 'field-3',
    name: 'Marina Bay Courts',
    address: '789 Marina Boulevard',
    city: 'San Francisco',
    state: 'CA',
    zipCode: '94123',
    numberOfCourts: 8,
    indoor: false,
    lighting: true,
    surface: 'concrete',
    amenities: ['Restrooms', 'Water Fountain', 'Parking', 'Cafe'],
    rating: 4.2,
    isPublic: true,
  },
];

export const mockGames: PickleballGame[] = [
  {
    id: 'game-1',
    fieldId: 'field-1',
    date: '2025-10-23',
    time: '18:00',
    duration: 120,
    skillLevel: 'intermediate',
    maxPlayers: 4,
    currentPlayers: 2,
    format: 'doubles',
    status: 'open',
    organizer: 'player-1',
  },
  {
    id: 'game-2',
    fieldId: 'field-2',
    date: '2025-10-24',
    time: '10:00',
    duration: 90,
    skillLevel: 'beginner',
    maxPlayers: 4,
    currentPlayers: 4,
    format: 'doubles',
    status: 'full',
    organizer: 'player-2',
  },
  {
    id: 'game-3',
    fieldId: 'field-3',
    date: '2025-10-25',
    time: '14:00',
    duration: 60,
    skillLevel: 'advanced',
    maxPlayers: 2,
    currentPlayers: 1,
    format: 'singles',
    status: 'open',
    organizer: 'player-3',
  },
  {
    id: 'game-4',
    fieldId: 'field-1',
    date: '2025-10-26',
    time: '16:00',
    duration: 120,
    skillLevel: 'open',
    maxPlayers: 8,
    currentPlayers: 5,
    format: 'mixed-doubles',
    status: 'open',
    organizer: 'player-1',
  },
];

export const mockPlayers: Player[] = [
  {
    id: 'player-1',
    name: 'Alex Johnson',
    email: 'alex@example.com',
    skillLevel: 'intermediate',
    gamesPlayed: 45,
    rating: 3.5,
    preferredFormat: 'doubles',
  },
  {
    id: 'player-2',
    name: 'Sarah Martinez',
    email: 'sarah@example.com',
    skillLevel: 'beginner',
    gamesPlayed: 12,
    rating: 2.5,
    preferredFormat: 'doubles',
  },
  {
    id: 'player-3',
    name: 'Mike Chen',
    email: 'mike@example.com',
    skillLevel: 'advanced',
    gamesPlayed: 150,
    rating: 4.8,
    preferredFormat: 'singles',
  },
  {
    id: 'player-4',
    name: 'Emily Davis',
    email: 'emily@example.com',
    skillLevel: 'intermediate',
    gamesPlayed: 78,
    rating: 3.8,
    preferredFormat: 'mixed-doubles',
  },
];
