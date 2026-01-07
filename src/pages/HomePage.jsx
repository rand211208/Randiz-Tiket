import React, { useState, useEffect } from 'react';
import CardEvent from '../components/CardEvent';
import { eventAPI } from '../services/endPoints';
import Button from '../components/Button';

const HomePage = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      setLoading(true);
      const response = await eventAPI.getAllEvents();
      setEvents(response.data);
    } catch (error) {
      console.error('Error fetching events:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredEvents = events.filter(event => {
    const matchesSearch = event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         event.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === 'all' || event.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  const categories = ['all', 'Music', 'Sports', 'Conference', 'Workshop', 'Exhibition'];

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px' }}>
      {/* Hero Section */}
      <div style={{
        backgroundColor: '#3b82f6',
        borderRadius: '12px',
        padding: '40px',
        marginBottom: '40px',
        color: 'white',
        textAlign: 'center',
      }}>
        <h1 style={{ fontSize: '36px', marginBottom: '16px' }}>
          🎉 Temukan Event Seru di Sekitar Anda!
        </h1>
        <p style={{ fontSize: '18px', marginBottom: '24px', opacity: 0.9 }}>
          Beli tiket untuk konser, workshop, olahraga, dan berbagai event menarik lainnya
        </p>
      </div>

      {/* Search and Filter Section */}
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '16px',
        marginBottom: '30px',
        padding: '20px',
        backgroundColor: '#f9fafb',
        borderRadius: '8px',
      }}>
        <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
          <div style={{ flex: 1 }}>
            <input
              type="text"
              placeholder="🔍 Cari event berdasarkan nama atau deskripsi..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{
                width: '100%',
                padding: '12px 16px',
                border: '1px solid #d1d5db',
                borderRadius: '6px',
                fontSize: '16px',
              }}
            />
          </div>
          <select
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
            style={{
              padding: '12px 16px',
              border: '1px solid #d1d5db',
              borderRadius: '6px',
              fontSize: '16px',
              backgroundColor: 'white',
            }}
          >
            {categories.map(category => (
              <option key={category} value={category}>
                {category === 'all' ? 'Semua Kategori' : category}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Events Section */}
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
          <h2 style={{ fontSize: '24px', color: '#1f2937', margin: 0 }}>
            🎭 Event Terbaru
          </h2>
          <div style={{ color: '#6b7280', fontSize: '14px' }}>
            Menampilkan {filteredEvents.length} event
          </div>
        </div>

        {loading ? (
          <div style={{ textAlign: 'center', padding: '40px' }}>
            <div style={{ fontSize: '18px', color: '#6b7280' }}>Memuat event...</div>
          </div>
        ) : filteredEvents.length === 0 ? (
          <div style={{
            textAlign: 'center',
            padding: '40px',
            backgroundColor: '#f9fafb',
            borderRadius: '8px',
          }}>
            <div style={{ fontSize: '18px', color: '#6b7280', marginBottom: '16px' }}>
              Tidak ada event yang ditemukan
            </div>
            <Button
              variant="outline"
              onClick={() => {
                setSearchTerm('');
                setFilterCategory('all');
              }}
            >
              Reset Pencarian
            </Button>
          </div>
        ) : (
          <div>
            {filteredEvents.map(event => (
              <CardEvent key={event.id} event={event} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default HomePage;