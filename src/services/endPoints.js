import api from './api';

const mockEvents = [
  {
    id: 1,
    title: 'Konser Nadhif Basamalah',
    description: 'Nikmati malam yang indah dengan alunan musik jazz terbaik dari musisi lokal dan internasional. Acara ini akan menampilkan berbagai genre jazz mulai dari tradisional hingga kontemporer.',
    date: '2025-12-20T19:00:00',
    location: 'Gelora Bung Karno, Jakarta',
    price: 150000,
    image: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80',
    category: 'Music',
    duration: 3,
    capacity: 1000,
    availableTickets: 250,
  },
  {
    id: 2,
    title: 'Workshop Digital Marketing 2025',
    description: 'Pelajari strategi digital marketing terbaru dari para ahli industri. Workshop ini cocok untuk pemula maupun profesional yang ingin mengembangkan skill digital marketing.',
    date: '2025-12-20T09:00:00',
    location: 'Convention Center, Surabaya',
    price: 200000,
    image: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80',
    category: 'Workshop',
    duration: 6,
    capacity: 200,
    availableTickets: 45,
  },
  {
    id: 3,
    title: 'Final Futsal neper',
    description: 'Pertandingan final liga basket nasional antara tim terbaik musim ini. Saksikan aksi spektakuler dari atlet-atlet terbaik Indonesia.',
    date: '2025-12-20T18:30:00',
    location: 'Perjuangan, Bima',
    price: 100000,
    image: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80',
    category: 'Sports',
    duration: 2,
    capacity: 5000,
    availableTickets: 1200,
  },
  {
    id: 4,
    title: 'Tech Conference 2025',
    description: 'Konferensi teknologi terbesar di Indonesia dengan pembicara dari perusahaan teknologi global dan lokal.',
    date: '2025-11-20T08:00:00',
    location: 'Jakarta Convention Center',
    price: 300000,
    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80',
    category: 'Conference',
    duration: 8,
    capacity: 1500,
    availableTickets: 800,
  },
  {
    id: 5,
    title: 'Festival Kuliner Cirebon',
    description: 'Rasakan kelezatan makanan tradisional dari Cirebon.',
    date: '2025-12-05T10:00:00',
    location: 'Lapangan Bima, Cirebon',
    price: 50000,
    image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80',
    category: 'Food',
    duration: 5,
    capacity: 3000,
    availableTickets: 2000,
  },
  {
    id: 6,
    title: 'Konser Musik Klasik',
    description: 'Orkestra simfoni dengan repertoar musik klasik dari komposer terkenal dunia.',
    date: '2025-12-30T19:30:00',
    location: 'Aula Simfonia, Jakarta',
    price: 250000,
    image: 'https://images.unsplash.com/photo-1518609878373-06d740f60d8b?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80',
    category: 'Music',
    duration: 2,
    capacity: 800,
    availableTickets: 150,
  },
];

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export const authAPI = {
  login: async (credentials) => {
    await delay(1000); 
    
    // Validasi sederhana
    if (!credentials.email || !credentials.password) {
      throw new Error('Email dan password harus diisi');
    }
    
    return {
      data: {
        token: 'mock-jwt-token-123456',
        user: {
          id: 1,
          name: credentials.email.split('@')[0] || 'User',
          email: credentials.email,
        }
      }
    };
  },
  
  register: async (userData) => {
    await delay(1000); 
    
    if (!userData.name || !userData.email || !userData.password) {
      throw new Error('Semua field harus diisi');
    }
    
   
    return {
      data: {
        token: 'mock-jwt-token-123456',
        user: {
          id: 2,
          name: userData.name,
          email: userData.email,
        }
      }
    };
  },
};


export const eventAPI = {
  getAllEvents: async () => {
    await delay(800); 
    return {
      data: mockEvents
    };
  },
  
  getEventById: async (id) => {
    await delay(600); 
    
    const event = mockEvents.find(event => event.id === parseInt(id));
    
    if (!event) {
      throw new Error('Event tidak ditemukan');
    }
    
    return {
      data: event
    };
  },
  
  createEvent: async (eventData) => {
    await delay(1000); // Simulasi delay jaringan
    
    const newEvent = {
      id: mockEvents.length + 1,
      ...eventData,
      createdAt: new Date().toISOString(),
    };
    
    mockEvents.push(newEvent);
    
    return {
      data: newEvent
    };
  },
};

// Ticket API
export const ticketAPI = {
  purchaseTicket: async (ticketData) => {
    await delay(1200); // Simulasi delay jaringan
    
    const event = mockEvents.find(e => e.id === parseInt(ticketData.eventId));
    
    if (!event) {
      throw new Error('Event tidak ditemukan');
    }
    
    if (ticketData.quantity > event.availableTickets) {
      throw new Error('Tiket tidak cukup');
    }
    
    // Update available tickets
    event.availableTickets -= ticketData.quantity;
    
    const ticket = {
      id: `TICKET-${Date.now()}`,
      eventId: ticketData.eventId,
      quantity: ticketData.quantity,
      totalPrice: event.price * ticketData.quantity,
      purchaseDate: new Date().toISOString(),
      status: 'pending',
    };
    
    return {
      data: ticket
    };
  },
  
  getMyTickets: async () => {
    await delay(800); // Simulasi delay jaringan
    
    // Simulasi data tiket user
    const tickets = [
      {
        id: 'TICKET-001',
        eventId: 1,
        eventTitle: 'Konser Jazz Malam',
        quantity: 2,
        totalPrice: 300000,
        purchaseDate: '2024-11-01T10:30:00',
        status: 'confirmed',
      },
      {
        id: 'TICKET-002',
        eventId: 2,
        eventTitle: 'Workshop Digital Marketing 2024',
        quantity: 1,
        totalPrice: 200000,
        purchaseDate: '2024-10-28T14:20:00',
        status: 'confirmed',
      },
    ];
    
    return {
      data: tickets
    };
  },
};

export const realAPI = {
  auth: {
    login: (credentials) => api.post('/auth/login', credentials),
    register: (userData) => api.post('/auth/register', userData),
  },
  events: {
    getAll: () => api.get('/events'),
    getById: (id) => api.get(`/events/${id}`),
    create: (eventData) => api.post('/events', eventData),
  },
  tickets: {
    purchase: (ticketData) => api.post('/tickets/purchase', ticketData),
    getMyTickets: () => api.get('/tickets/my-tickets'),
  },
};

export default {
  authAPI,
  eventAPI,
  ticketAPI,
  realAPI,
};