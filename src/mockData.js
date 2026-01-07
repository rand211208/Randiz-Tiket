export const mockEvents = [
  {
    id: 1,
    title: 'Konser Jazz Malam',
    description: 'Nikmati malam yang indah dengan alunan musik jazz terbaik dari musisi lokal dan internasional. Acara ini akan menampilkan berbagai genre jazz mulai dari tradisional hingga kontemporer.',
    date: '2024-12-25T19:00:00',
    location: 'Gelora Bung Karno, Jakarta',
    price: 150000,
    image: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80',
    category: 'Music',
    duration: 3,
    capacity: 1000,
    availableTickets: 250,
  },
  {
    id: 2,
    title: 'Workshop Digital Marketing 2024',
    description: 'Pelajari strategi digital marketing terbaru dari para ahli industri. Workshop ini cocok untuk pemula maupun profesional yang ingin mengembangkan skill digital marketing.',
    date: '2024-11-15T09:00:00',
    location: 'Convention Center, Surabaya',
    price: 200000,
    image: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80',
    category: 'Workshop',
    duration: 6,
    capacity: 200,
    availableTickets: 45,
  },
  {
    id: 3,
    title: 'Final Liga Basket Nasional',
    description: 'Pertandingan final liga basket nasional antara tim terbaik musim ini. Saksikan aksi spektakuler dari atlet-atlet terbaik Indonesia.',
    date: '2024-12-10T18:30:00',
    location: 'Istora Senayan, Jakarta',
    price: 100000,
    image: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80',
    category: 'Sports',
    duration: 2,
    capacity: 5000,
    availableTickets: 1200,
  },
];

export const mockUser = {
  id: 1,
  name: 'John Doe',
  email: 'john@example.com',
};

export const mockTicket = {
  id: 'TICKET-001',
  eventId: 1,
  userId: 1,
  quantity: 2,
  totalPrice: 300000,
  status: 'pending',
  createdAt: new Date().toISOString(),
};