import { District, Stadium } from '../types';

// Bakı şəhərinin rayonları
export const districts: District[] = [
  {
    id: 'sabail',
    name: 'Səbail',
    description: 'Bakının mərkəzi rayonu, tarixi ərazilər',
  },
  {
    id: 'nasimi',
    name: 'Nəsimi',
    description: 'Şəhərin mərkəzi biznes rayonu',
  },
  {
    id: 'yasamal',
    name: 'Yasamal',
    description: 'Sıx məskunlaşmış yaşayış rayonu',
  },
  {
    id: 'narimanov',
    name: 'Nərimanov',
    description: 'Müasir infrastrukturlu rayon',
  },
  {
    id: 'nizami',
    name: 'Nizami',
    description: 'Bakının böyük rayonlarından biri',
  },
  {
    id: 'xatai',
    name: 'Xətai',
    description: 'Sənaye və yaşayış zonası',
  },
  {
    id: 'suraxani',
    name: 'Suraxanı',
    description: 'Şəhərin şərq hissəsində yerləşir',
  },
  {
    id: 'qaradag',
    name: 'Qaradağ',
    description: 'Bakının cənub rayonu',
  },
  {
    id: 'binaqadi',
    name: 'Binəqədi',
    description: 'Şəhərin şimal-qərb hissəsi',
  },
  {
    id: 'sabuncu',
    name: 'Sabunçu',
    description: 'Tarixi sənaye rayonu',
  },
  {
    id: 'pirallahi',
    name: 'Pirallahı',
    description: 'Ada rayonu',
  },
  {
    id: 'xazar',
    name: 'Xəzər',
    description: 'Dəniz kənarı rayon',
  },
];

// Stadionlar (demo data)
export const stadiums: Stadium[] = [
  // Səbail
  {
    id: 'stadium-1',
    name: 'Səbail Arena',
    districtId: 'sabail',
    address: 'Neftçilər prospekti 123',
    capacity: 22,
    pricePerHour: 80,
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1556056504-5c7696c4c28d?w=800',
    amenities: ['Duş', 'Soyunma otağı', 'Parkinq', 'Kafeteriya'],
    contactPhone: '+994 50 123 45 67',
    workingHours: { open: '08:00', close: '23:00' },
    isAvailable: true,
  },
  {
    id: 'stadium-2',
    name: 'Bayıl Stadium',
    districtId: 'sabail',
    address: 'Bayıl qəsəbəsi 45',
    capacity: 14,
    pricePerHour: 60,
    rating: 4.5,
    image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800',
    amenities: ['Duş', 'Soyunma otağı'],
    contactPhone: '+994 50 234 56 78',
    workingHours: { open: '09:00', close: '22:00' },
    isAvailable: true,
  },

  // Nəsimi
  {
    id: 'stadium-3',
    name: 'Nəsimi Sport Center',
    districtId: 'nasimi',
    address: '28 May küçəsi 78',
    capacity: 20,
    pricePerHour: 100,
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1459865264687-595d652de67e?w=800',
    amenities: ['Duş', 'Soyunma otağı', 'Parkinq', 'Kafeteriya', 'Wi-Fi'],
    contactPhone: '+994 50 345 67 89',
    workingHours: { open: '07:00', close: '00:00' },
    isAvailable: true,
  },
  {
    id: 'stadium-4',
    name: 'Azadlıq Arena',
    districtId: 'nasimi',
    address: 'Azadlıq prospekti 156',
    capacity: 16,
    pricePerHour: 75,
    rating: 4.6,
    image: 'https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?w=800',
    amenities: ['Duş', 'Soyunma otağı', 'Parkinq'],
    contactPhone: '+994 50 456 78 90',
    workingHours: { open: '08:00', close: '23:00' },
    isAvailable: false,
  },

  // Yasamal
  {
    id: 'stadium-5',
    name: 'Yasamal Mini Futbol',
    districtId: 'yasamal',
    address: 'Şərifzadə küçəsi 34',
    capacity: 12,
    pricePerHour: 50,
    rating: 4.3,
    image: 'https://images.unsplash.com/photo-1529900748604-07564a03e7a6?w=800',
    amenities: ['Duş', 'Soyunma otağı'],
    contactPhone: '+994 50 567 89 01',
    workingHours: { open: '10:00', close: '22:00' },
    isAvailable: true,
  },
  {
    id: 'stadium-6',
    name: 'Victory Stadium',
    districtId: 'yasamal',
    address: 'Hüseyn Cavid prospekti 89',
    capacity: 18,
    pricePerHour: 70,
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=800',
    amenities: ['Duş', 'Soyunma otağı', 'Parkinq', 'Əşya saxlama'],
    contactPhone: '+994 50 678 90 12',
    workingHours: { open: '08:00', close: '23:00' },
    isAvailable: true,
  },

  // Nərimanov
  {
    id: 'stadium-7',
    name: 'Gənclik Stadion',
    districtId: 'narimanov',
    address: 'Atatürk prospekti 45',
    capacity: 24,
    pricePerHour: 90,
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1518604666860-9ed391f76460?w=800',
    amenities: ['Duş', 'Soyunma otağı', 'Parkinq', 'Kafeteriya', 'Wi-Fi', 'VIP otağı'],
    contactPhone: '+994 50 789 01 23',
    workingHours: { open: '06:00', close: '00:00' },
    isAvailable: true,
  },
  {
    id: 'stadium-8',
    name: 'Montin Arena',
    districtId: 'narimanov',
    address: 'Koroğlu Rəhimov küçəsi 12',
    capacity: 14,
    pricePerHour: 65,
    rating: 4.4,
    image: 'https://images.unsplash.com/photo-1575361204480-aadea25e6e68?w=800',
    amenities: ['Duş', 'Soyunma otağı', 'Parkinq'],
    contactPhone: '+994 50 890 12 34',
    workingHours: { open: '09:00', close: '22:00' },
    isAvailable: true,
  },

  // Nizami
  {
    id: 'stadium-9',
    name: 'Nizami Sport Complex',
    districtId: 'nizami',
    address: 'Həsən Əliyev küçəsi 67',
    capacity: 20,
    pricePerHour: 85,
    rating: 4.6,
    image: 'https://images.unsplash.com/photo-1560272564-c83b66b1ad12?w=800',
    amenities: ['Duş', 'Soyunma otağı', 'Parkinq', 'Kafeteriya'],
    contactPhone: '+994 50 901 23 45',
    workingHours: { open: '07:00', close: '23:00' },
    isAvailable: true,
  },

  // Xətai
  {
    id: 'stadium-10',
    name: 'Xətai Arena',
    districtId: 'xatai',
    address: 'Babək prospekti 234',
    capacity: 16,
    pricePerHour: 55,
    rating: 4.2,
    image: 'https://images.unsplash.com/photo-1551958219-acbc608c6377?w=800',
    amenities: ['Duş', 'Soyunma otağı'],
    contactPhone: '+994 50 012 34 56',
    workingHours: { open: '08:00', close: '22:00' },
    isAvailable: true,
  },
  {
    id: 'stadium-11',
    name: 'Əhmədli Stadium',
    districtId: 'xatai',
    address: 'Əhmədli qəsəbəsi 78',
    capacity: 22,
    pricePerHour: 60,
    rating: 4.5,
    image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800',
    amenities: ['Duş', 'Soyunma otağı', 'Parkinq'],
    contactPhone: '+994 50 123 45 67',
    workingHours: { open: '07:00', close: '23:00' },
    isAvailable: true,
  },

  // Suraxanı
  {
    id: 'stadium-12',
    name: 'Hövsan Arena',
    districtId: 'suraxani',
    address: 'Hövsan qəsəbəsi 45',
    capacity: 18,
    pricePerHour: 45,
    rating: 4.0,
    image: 'https://images.unsplash.com/photo-1459865264687-595d652de67e?w=800',
    amenities: ['Duş', 'Soyunma otağı'],
    contactPhone: '+994 50 234 56 78',
    workingHours: { open: '09:00', close: '21:00' },
    isAvailable: true,
  },

  // Qaradağ
  {
    id: 'stadium-13',
    name: 'Lökbatan Sport',
    districtId: 'qaradag',
    address: 'Lökbatan qəsəbəsi 23',
    capacity: 14,
    pricePerHour: 40,
    rating: 4.1,
    image: 'https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?w=800',
    amenities: ['Duş', 'Soyunma otağı', 'Parkinq'],
    contactPhone: '+994 50 345 67 89',
    workingHours: { open: '08:00', close: '22:00' },
    isAvailable: true,
  },

  // Binəqədi
  {
    id: 'stadium-14',
    name: 'Binəqədi Stadium',
    districtId: 'binaqadi',
    address: 'Biləcəri qəsəbəsi 56',
    capacity: 20,
    pricePerHour: 55,
    rating: 4.4,
    image: 'https://images.unsplash.com/photo-1529900748604-07564a03e7a6?w=800',
    amenities: ['Duş', 'Soyunma otağı', 'Parkinq', 'Kafeteriya'],
    contactPhone: '+994 50 456 78 90',
    workingHours: { open: '07:00', close: '23:00' },
    isAvailable: true,
  },
  {
    id: 'stadium-15',
    name: 'M.Hadi Arena',
    districtId: 'binaqadi',
    address: 'Mikayıl Hadi küçəsi 89',
    capacity: 16,
    pricePerHour: 65,
    rating: 4.6,
    image: 'https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=800',
    amenities: ['Duş', 'Soyunma otağı', 'Parkinq', 'Wi-Fi'],
    contactPhone: '+994 50 567 89 01',
    workingHours: { open: '08:00', close: '00:00' },
    isAvailable: true,
  },

  // Sabunçu
  {
    id: 'stadium-16',
    name: 'Bakıxanov Arena',
    districtId: 'sabuncu',
    address: 'Bakıxanov qəsəbəsi 34',
    capacity: 18,
    pricePerHour: 50,
    rating: 4.3,
    image: 'https://images.unsplash.com/photo-1518604666860-9ed391f76460?w=800',
    amenities: ['Duş', 'Soyunma otağı', 'Parkinq'],
    contactPhone: '+994 50 678 90 12',
    workingHours: { open: '08:00', close: '22:00' },
    isAvailable: true,
  },

  // Xəzər
  {
    id: 'stadium-17',
    name: 'Mərdəkan Beach Stadium',
    districtId: 'xazar',
    address: 'Mərdəkan qəsəbəsi 12',
    capacity: 14,
    pricePerHour: 70,
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1575361204480-aadea25e6e68?w=800',
    amenities: ['Duş', 'Soyunma otağı', 'Parkinq', 'Çimərlik', 'Kafeteriya'],
    contactPhone: '+994 50 789 01 23',
    workingHours: { open: '07:00', close: '00:00' },
    isAvailable: true,
  },
  {
    id: 'stadium-18',
    name: 'Şüvəlan Sport',
    districtId: 'xazar',
    address: 'Şüvəlan qəsəbəsi 56',
    capacity: 16,
    pricePerHour: 60,
    rating: 4.5,
    image: 'https://images.unsplash.com/photo-1560272564-c83b66b1ad12?w=800',
    amenities: ['Duş', 'Soyunma otağı', 'Parkinq'],
    contactPhone: '+994 50 890 12 34',
    workingHours: { open: '08:00', close: '23:00' },
    isAvailable: true,
  },

  // Pirallahı
  {
    id: 'stadium-19',
    name: 'Pirallahı Arena',
    districtId: 'pirallahi',
    address: 'Pirallahı adası 8',
    capacity: 12,
    pricePerHour: 45,
    rating: 4.0,
    image: 'https://images.unsplash.com/photo-1551958219-acbc608c6377?w=800',
    amenities: ['Duş', 'Soyunma otağı'],
    contactPhone: '+994 50 901 23 45',
    workingHours: { open: '09:00', close: '21:00' },
    isAvailable: true,
  },
];

// Rayona görə stadionları filtrlə
export const getStadiumsByDistrict = (districtId: string): Stadium[] => {
  return stadiums.filter((stadium) => stadium.districtId === districtId);
};

// Stadion ID-yə görə tap
export const getStadiumById = (id: string): Stadium | undefined => {
  return stadiums.find((stadium) => stadium.id === id);
};

// Rayon ID-yə görə tap
export const getDistrictById = (id: string): District | undefined => {
  return districts.find((district) => district.id === id);
};
