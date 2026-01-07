import React, { useEffect, useState } from 'react';

const HistoryPage = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const savedOrders = JSON.parse(localStorage.getItem('orders') || '[]');
    setOrders(savedOrders.reverse()); // terbaru di atas
  }, []);

  return (
    <div style={{ maxWidth: '900px', margin: '40px auto', padding: '20px' }}>
      <h1 style={{ fontSize: '28px', marginBottom: '24px' }}>
        📜 Riwayat Checkout
      </h1>

      {orders.length === 0 ? (
        <p style={{ color: '#6b7280' }}>Belum ada transaksi.</p>
      ) : (
        orders.map((order, index) => (
          <div
            key={index}
            style={{
              border: '1px solid #e5e7eb',
              borderRadius: '12px',
              padding: '20px',
              marginBottom: '16px',
              backgroundColor: 'white',
            }}
          >
            <h3 style={{ marginBottom: '8px' }}>
              🎫 {order.event.title}
            </h3>

            <p>📅 Tanggal: {new Date(order.orderDate).toLocaleString('id-ID')}</p>
            <p>🎟️ Jumlah tiket: {order.ticket.quantity}</p>
            <p>💳 Metode: {order.paymentMethod}</p>
            <p>📞 No HP: {order.phone}</p>

            <strong style={{ color: '#10b981' }}>
              ✅ {order.status.toUpperCase()}
            </strong>
          </div>
        ))
      )}
    </div>
  );
};

export default HistoryPage;
