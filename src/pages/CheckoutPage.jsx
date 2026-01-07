import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Button from '../components/Button';

const CheckoutPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useAuth();
  
  const [paymentMethod, setPaymentMethod] = useState('bank_transfer');
  const [orderData, setOrderData] = useState(null);
  const [processing, setProcessing] = useState(false);
  const [success, setSuccess] = useState(false);

  const [phone, setPhone] = useState('');


  useEffect(() => {
    if (!location.state?.ticket || !location.state?.event) {
      navigate('/');
      return;
    }
    setOrderData(location.state);
  }, [location.state, navigate]);

const handleConfirmPayment = () => {
  if (!phone) {
    alert('Nomor telepon wajib diisi!');
    return;
  }

  if (phone.length !== 12) {
    alert('Nomor telepon tidak valid! Harus terdiri dari 12 digit.');
    return;
  }

  setProcessing(true);

  setTimeout(() => {
    setProcessing(false);
    setSuccess(true);

    const orders = JSON.parse(localStorage.getItem('orders') || '[]');
    orders.push({
      ...orderData,
      phone,
      paymentMethod,
      status: 'success',
      orderDate: new Date().toISOString(),
    });

    localStorage.setItem('orders', JSON.stringify(orders));
  }, 2000);
};


  const handleBackToHome = () => {
    navigate('/');
  };

  if (!orderData) {
    return (
      <div style={{ textAlign: 'center', padding: '40px' }}>
        <div style={{ fontSize: '18px', color: '#6b7280' }}>Memuat data checkout...</div>
      </div>
    );
  }

  const { ticket, event } = orderData;

  const containerStyle = {
    maxWidth: '800px',
    margin: '0 auto',
    padding: '20px',
  };

  const cardStyle = {
    backgroundColor: 'white',
    border: '1px solid #e5e7eb',
    borderRadius: '12px',
    padding: '30px',
    marginBottom: '20px',
    boxShadow: '0 4px 6px rgba(0,0,0,0.05)',
  };

  const successStyle = {
    backgroundColor: '#10b981',
    color: 'white',
    padding: '30px',
    borderRadius: '12px',
    textAlign: 'center',
    marginBottom: '20px',
  };

  return (
    <div style={containerStyle}>
      <h1 style={{ fontSize: '28px', color: '#1f2937', marginBottom: '30px' }}>
        🛒 Checkout
      </h1>

      {success ? (
        <div style={successStyle}>
          <div style={{ fontSize: '48px', marginBottom: '16px' }}>✅</div>
          <h2 style={{ fontSize: '24px', marginBottom: '12px' }}>Pembayaran Berhasil!</h2>
          <p style={{ fontSize: '16px', opacity: 0.9, marginBottom: '24px' }}>
            Tiket untuk <strong>{event.title}</strong> telah berhasil dipesan.
            E-tiket telah dikirim ke email <strong>{user?.email}</strong>.
          </p>
          <Button
            variant="primary"
            onClick={handleBackToHome}
          >
            Kembali ke Home
          </Button>
        </div>
      ) : (
        <>
          {/* Order Summary */}
          <div style={cardStyle}>
            <h2 style={{ fontSize: '20px', color: '#1f2937', marginBottom: '20px' }}>
              📋 Ringkasan Pesanan
            </h2>
            
            <div style={{ display: 'flex', gap: '20px', marginBottom: '20px' }}>
              <img
                src={event.image || 'https://via.placeholder.com/100x100'}
                alt={event.title}
                style={{ width: '100px', height: '100px', objectFit: 'cover', borderRadius: '8px' }}
              />
              <div style={{ flex: 1 }}>
                <h3 style={{ fontSize: '18px', margin: '0 0 8px 0', color: '#1f2937' }}>
                  {event.title}
                </h3>
                <p style={{ margin: '0 0 4px 0', color: '#6b7280', fontSize: '14px' }}>
                  📍 {event.location}
                </p>
                <p style={{ margin: '0 0 8px 0', color: '#6b7280', fontSize: '14px' }}>
                  📅 {new Date(event.date).toLocaleDateString('id-ID')}
                </p>
                <div style={{ display: 'flex', gap: '16px', fontSize: '14px', color: '#4b5563' }}>
                  <span>🎟️ {ticket.quantity} tiket</span>
                  <span>💰 Rp {event.price?.toLocaleString('id-ID')} per tiket</span>
                </div>
              </div>
            </div>

            <div style={{ 
              padding: '16px', 
              backgroundColor: '#f9fafb', 
              borderRadius: '8px',
              marginTop: '20px'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                <span style={{ color: '#6b7280' }}>Subtotal</span>
                <span style={{ fontWeight: '500' }}>
                  Rp {(event.price * ticket.quantity).toLocaleString('id-ID')}
                </span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                <span style={{ color: '#6b7280' }}>Biaya Admin</span>
                <span style={{ fontWeight: '500' }}>
                  Rp {5000}
                </span>
              </div>
              <div style={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                paddingTop: '12px',
                borderTop: '1px solid #e5e7eb'
              }}>
                <span style={{ fontSize: '18px', fontWeight: 'bold', color: '#1f2937' }}>Total Pembayaran</span>
                <span style={{ fontSize: '24px', fontWeight: 'bold', color: '#3b82f6' }}>
                  Rp {(event.price * ticket.quantity + 5000).toLocaleString('id-ID')}
                </span>
              </div>
            </div>
          </div>

          {/* Payment Method */}
          <div style={cardStyle}>
            <h2 style={{ fontSize: '20px', color: '#1f2937', marginBottom: '20px' }}>
              💳 Metode Pembayaran
            </h2>
            
            <div style={{ marginBottom: '24px' }}>
              {[
                { id: 'bank_transfer', label: 'Transfer Bank', icon: '🏦' },
                { id: 'credit_card', label: 'Kartu Kredit', icon: '💳' },
                { id: 'ewallet', label: 'E-Wallet', icon: '📱' },
                { id: 'cod', label: 'Bayar di Tempat', icon: '💰' },
              ].map(method => (
                <div
                  key={method.id}
                  onClick={() => setPaymentMethod(method.id)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    padding: '16px',
                    border: `2px solid ${paymentMethod === method.id ? '#3b82f6' : '#e5e7eb'}`,
                    borderRadius: '8px',
                    marginBottom: '12px',
                    cursor: 'pointer',
                    backgroundColor: paymentMethod === method.id ? '#eff6ff' : 'white',
                    transition: 'all 0.3s ease',
                  }}
                >
                  <div style={{ fontSize: '24px', marginRight: '12px' }}>{method.icon}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: '500', color: '#1f2937' }}>{method.label}</div>
                    <div style={{ fontSize: '14px', color: '#6b7280' }}>
                      {method.id === 'bank_transfer' && 'Transfer ke rekening bank yang tersedia'}
                      {method.id === 'credit_card' && 'MasterCard, Visa, atau JCB'}
                      {method.id === 'ewallet' && 'OVO, GoPay, Dana, atau LinkAja'}
                      {method.id === 'cod' && 'Bayar saat datang ke event'}
                    </div>
                  </div>
                  {paymentMethod === method.id && (
                    <div style={{ color: '#3b82f6', fontSize: '20px' }}>✓</div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* User Information */}
          <div style={cardStyle}>
            <h2 style={{ fontSize: '20px', color: '#1f2937', marginBottom: '20px' }}>
              👤 Informasi Pemesan
            </h2>
            
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px' }}>
              <div>
                <div style={{ fontSize: '14px', color: '#6b7280', marginBottom: '4px' }}>Nama</div>
                <div style={{ fontSize: '16px', color: '#1f2937', fontWeight: '500' }}>{user?.name}</div>
              </div>
              <div>
                <div style={{ fontSize: '14px', color: '#6b7280', marginBottom: '4px' }}>Email</div>
                <div style={{ fontSize: '16px', color: '#1f2937', fontWeight: '500' }}>{user?.email}</div>
              </div>
              <div>
                <div style={{ fontSize: '14px', color: '#6b7280', marginBottom: '4px' }}>No. Telepon</div>
               <input
                  type="tel"
                  placeholder="Masukkan nomor telepon"
                  value={phone}
                  onChange={(e) => {
                    const value = e.target.value.replace(/\D/g, '');
                    if (value.length <= 12) {
                      setPhone(value);
                    }
                  }}
                  style={{
                    width: '100%',
                    padding: '8px 12px',
                    border: '1px solid #d1d5db',
                    borderRadius: '6px',
                    fontSize: '16px',
                  }}
                />


              </div>
            </div>
          </div>
          

          {/* Action Buttons */}
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '30px' }}>
            <Button
              variant="outline"
              onClick={() => navigate(-1)}
            >
              ← Kembali
            </Button>
            <Button
              variant="primary"
              size="large"
              onClick={handleConfirmPayment}
              disabled={processing}
            >
              {processing ? 'Memproses Pembayaran...' : 'Konfirmasi Pembayaran'}
            </Button>
          </div>
        </>
      )}
    </div>
  );
};

export default CheckoutPage;