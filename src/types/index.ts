// Stadion tipi
export interface Stadium {
  id: string;
  name: string;
  districtId: string;
  address: string;
  capacity: number;
  pricePerHour: number;
  rating: number;
  image: string;
  amenities: string[];
  contactPhone: string;
  workingHours: {
    open: string;
    close: string;
  };
  isAvailable: boolean;
}

// Rayon tipi
export interface District {
  id: string;
  name: string;
  description: string;
}

// Rezervasiya tipi (gələcəkdə Firebase ilə istifadə olunacaq)
export interface Reservation {
  id: string;
  stadiumId: string;
  userId: string;
  date: string;
  startTime: string;
  endTime: string;
  totalPrice: number;
  status: 'pending' | 'confirmed' | 'cancelled';
  createdAt: string;
}

// İstifadəçi tipi (gələcəkdə Firebase Auth ilə)
export interface User {
  id: string;
  name: string;
  phone: string;
  email?: string;
  createdAt: string;
}
