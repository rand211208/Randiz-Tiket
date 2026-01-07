import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { eventAPI, ticketAPI } from '../services/endPoints';
import Button from '../components/Button';

const EventDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [purchasing, setPurchasing] = useState(false);

  useEffect(() => {
    fetchEventDetails();
  }, [id]);

  const fetchEventDetails = async () => {
    try {
      setLoading(true);
      const response = await eventAPI.getEventById(id);
      setEvent(response.data);
    } catch (err) {
      setError('Gagal memuat detail event');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handlePurchase = async () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    setPurchasing(true);
    try {
      const response = await ticketAPI.purchaseTicket({
        eventId: id,
        quantity,
      });
      
      // Redirect ke halaman checkout dengan data pembelian
      navigate('/checkout', { state: { 
        ticket: response.data,
        event: event 
      }});
    } catch (err) {
      setError(err.response?.data?.message || 'Gagal membeli tiket');
    } finally {
      setPurchasing(false);
    }
  };

  if (loading) {
    return (
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center',
        height: '400px'
      }}>
        <div style={{ fontSize: '18px', color: '#6b7280' }}>Memuat detail event...</div>
      </div>
    );
  }

  if (error || !event) {
    return (
      <div style={{ 
        maxWidth: '800px', 
        margin: '40px auto',
        textAlign: 'center'
      }}>
        <div style={{ fontSize: '18px', color: '#ef4444', marginBottom: '20px' }}>
          {error || 'Event tidak ditemukan'}
        </div>
        <Button onClick={() => navigate('/')}>Kembali ke Home</Button>
      </div>
    );
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('id-ID', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const containerStyle = {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '20px',
  };

  const heroStyle = {
    position: 'relative',
    borderRadius: '12px',
    overflow: 'hidden',
    marginBottom: '30px',
  };

  const overlayStyle = {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    background: 'linear-gradient(transparent, rgba(0,0,0,0.8))',
    padding: '30px',
    color: 'white',
  };

  const infoSectionStyle = {
    display: 'grid',
    gridTemplateColumns: '2fr 1fr',
    gap: '30px',
    marginTop: '30px',
  };

  const ticketCardStyle = {
    backgroundColor: 'white',
    border: '1px solid #e5e7eb',
    borderRadius: '12px',
    padding: '24px',
    boxShadow: '0 4px 6px rgba(0,0,0,0.05)',
  };

  return (
    <div style={containerStyle}>
      {/* Hero Section */}
      <div style={heroStyle}>
        <img
          src={event.image || 'https://via.placeholder.com/1200x400'}
          alt={event.title}
          style={{ width: '100%', height: '400px', objectFit: 'cover' }}
        />
        <div style={overlayStyle}>
          <h1 style={{ fontSize: '32px', margin: '0 0 8px 0' }}>{event.title}</h1>
          <p style={{ fontSize: '18px', margin: 0, opacity: 0.9 }}>
            📅 {formatDate(event.date)} | 📍 {event.location}
          </p>
        </div>
      </div>

      <div style={infoSectionStyle}>
        {/* Event Details */}
        <div>
          <div style={{ marginBottom: '30px' }}>
            <h2 style={{ fontSize: '24px', color: '#1f2937', marginBottom: '16px' }}>📝 Deskripsi Event</h2>
            <div style={{
              backgroundColor: 'white',
              border: '1px solid #e5e7eb',
              borderRadius: '8px',
              padding: '20px',
            }}>
              <p style={{ lineHeight: '1.6', color: '#4b5563', margin: 0 }}>
                {event.description}
              </p>
            </div>
          </div>

          <div style={{ marginBottom: '30px' }}>
            <h2 style={{ fontSize: '24px', color: '#1f2937', marginBottom: '16px' }}>ℹ️ Informasi</h2>
            <div style={{
              backgroundColor: 'white',
              border: '1px solid #e5e7eb',
              borderRadius: '8px',
              padding: '20px',
            }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px' }}>
                <div>
                  <div style={{ fontSize: '14px', color: '#6b7280', marginBottom: '4px' }}>Kategori</div>
                  <div style={{ fontSize: '16px', color: '#1f2937', fontWeight: '500' }}>{event.category}</div>
                </div>
                <div>
                  <div style={{ fontSize: '14px', color: '#6b7280', marginBottom: '4px' }}>Durasi</div>
                  <div style={{ fontSize: '16px', color: '#1f2937', fontWeight: '500' }}>{event.duration} jam</div>
                </div>
                <div>
                  <div style={{ fontSize: '14px', color: '#6b7280', marginBottom: '4px' }}>Kapasitas</div>
                  <div style={{ fontSize: '16px', color: '#1f2937', fontWeight: '500' }}>{event.capacity} orang</div>
                </div>
                <div>
                  <div style={{ fontSize: '14px', color: '#6b7280', marginBottom: '4px' }}>Tiket Tersedia</div>
                  <div style={{ fontSize: '16px', color: '#1f2937', fontWeight: '500' }}>{event.availableTickets} tiket</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Ticket Purchase Card */}
        <div style={ticketCardStyle}>
          <h3 style={{ fontSize: '20px', color: '#1f2937', marginBottom: '24px' }}>🎟️ Beli Tiket</h3>
          
          <div style={{ marginBottom: '24px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
              <span style={{ color: '#6b7280' }}>Harga per tiket</span>
              <span style={{ fontSize: '24px', fontWeight: 'bold', color: '#3b82f6' }}>
                Rp {event.price?.toLocaleString('id-ID') || '0'}
              </span>
            </div>
            
            <div style={{ marginBottom: '24px' }}>
              <div style={{ marginBottom: '8px', color: '#6b7280' }}>Jumlah Tiket</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <Button
                  variant="outline"
                  size="small"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  disabled={quantity <= 1}
                >
                  -
                </Button>
                <span style={{ fontSize: '18px', fontWeight: '500' }}>{quantity}</span>
                <Button
                  variant="outline"
                  size="small"
                  onClick={() => setQuantity(Math.min(event.availableTickets, quantity + 1))}
                  disabled={quantity >= event.availableTickets}
                >
                  +
                </Button>
                <span style={{ marginLeft: 'auto', fontSize: '14px', color: '#6b7280' }}>
                  Maks: {event.availableTickets}
                </span>
              </div>
            </div>

            <div style={{ 
              padding: '16px', 
              backgroundColor: '#f9fafb', 
              borderRadius: '8px',
              marginBottom: '24px'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                <span style={{ color: '#6b7280' }}>Subtotal</span>
                <span style={{ fontWeight: '500' }}>
                  Rp {(event.price * quantity).toLocaleString('id-ID')}
                </span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: '#6b7280' }}>Total</span>
                <span style={{ fontSize: '20px', fontWeight: 'bold', color: '#3b82f6' }}>
                  Rp {(event.price * quantity).toLocaleString('id-ID')}
                </span>
              </div>
            </div>
          </div>

          {error && (
            <div style={{ 
              backgroundColor: '#fee2e2', 
              color: '#991b1b', 
              padding: '12px', 
              borderRadius: '6px',
              marginBottom: '16px',
              fontSize: '14px'
            }}>
              ❌ {error}
            </div>
          )}

          <Button
            variant="primary"
            size="large"
            fullWidth
            onClick={handlePurchase}
            disabled={purchasing || event.availableTickets === 0}
          >
            {purchasing ? 'Memproses...' : (
              event.availableTickets === 0 ? 'Tiket Habis' : 'Beli Sekarang'
            )}
          </Button>

          {event.availableTickets < 10 && event.availableTickets > 0 && (
            <div style={{ 
              marginTop: '12px', 
              fontSize: '14px', 
              color: '#ef4444',
              textAlign: 'center'
            }}>
              ⚠️ Hanya tersisa {event.availableTickets} tiket!
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default EventDetailPage;