import React from 'react';
import { useNavigate } from 'react-router-dom';
import Button from './Button';

const CardEvent = ({ event }) => {
  const navigate = useNavigate();

  const cardStyle = {
    border: '1px solid #e5e7eb',
    borderRadius: '8px',
    overflow: 'hidden',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
    backgroundColor: 'white',
    cursor: 'pointer',
    marginBottom: '20px',
  };

  const cardHoverStyle = {
    transform: 'translateY(-4px)',
    boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
  };

  const [isHovered, setIsHovered] = React.useState(false);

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

  const handleCardClick = () => {
    navigate(`/event/${event.id}`);
  };

  return (
    <div
      style={{
        ...cardStyle,
        ...(isHovered ? cardHoverStyle : {}),
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={handleCardClick}
    >
      <div style={{ padding: '20px' }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px' }}>
          <div style={{ flex: '0 0 120px' }}>
            <img
              src={event.image || 'https://via.placeholder.com/120x120'}
              alt={event.title}
              style={{
                width: '120px',
                height: '120px',
                objectFit: 'cover',
                borderRadius: '4px',
              }}
            />
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <h3 style={{ margin: '0 0 8px 0', fontSize: '20px', color: '#1f2937' }}>
                  {event.title}
                </h3>
                <p style={{ margin: '0 0 8px 0', color: '#6b7280', fontSize: '14px' }}>
                  <span style={{ marginRight: '16px' }}>📍 {event.location}</span>
                  <span>📅 {formatDate(event.date)}</span>
                </p>
                <p style={{ margin: '0 0 12px 0', color: '#4b5563', lineHeight: '1.5' }}>
                  {event.description?.substring(0, 100)}...
                </p>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#3b82f6', marginBottom: '8px' }}>
                  {event.price ? `Rp ${event.price.toLocaleString('id-ID')}` : 'Gratis'}
                </div>
                <Button
                  variant="primary"
                  size="small"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleCardClick();
                  }}
                >
                  Lihat Detail
                </Button>
              </div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '12px' }}>
              <div style={{ display: 'flex', gap: '8px' }}>
                <span style={{
                  padding: '4px 8px',
                  backgroundColor: '#f3f4f6',
                  borderRadius: '4px',
                  fontSize: '12px',
                  color: '#4b5563',
                }}>
                  🎵 {event.category}
                </span>
                <span style={{
                  padding: '4px 8px',
                  backgroundColor: '#fef3c7',
                  borderRadius: '4px',
                  fontSize: '12px',
                  color: '#92400e',
                }}>
                  ⏰ {event.duration} jam
                </span>
              </div>
              <div style={{ fontSize: '14px', color: '#6b7280' }}>
                Tersisa: <strong>{event.availableTickets}</strong> tiket
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CardEvent;