import React from 'react';

const Footer = () => {
  const footerStyle = {
    backgroundColor: '#1f2937',
    color: 'white',
    padding: '40px 0 20px 0',
    marginTop: '40px',
  };

  const containerStyle = {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 20px',
  };

  const contentStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '40px',
    marginBottom: '40px',
  };

  const columnStyle = {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
  };

  const headingStyle = {
    fontSize: '18px',
    fontWeight: 'bold',
    marginBottom: '12px',
    color: '#f3f4f6',
  };

  const linkStyle = {
    color: '#d1d5db',
    textDecoration: 'none',
    fontSize: '14px',
    transition: 'color 0.3s ease',
  };

  const bottomStyle = {
    borderTop: '1px solid #374151',
    paddingTop: '20px',
    textAlign: 'center',
    fontSize: '14px',
    color: '#9ca3af',
  };

  return (
    <footer style={footerStyle}>
      <div style={containerStyle}>
        <div style={contentStyle}>
          <div style={columnStyle}>
            <h4 style={headingStyle}>🎫 Randiz Tiket</h4>
            <p style={{ color: '#d1d5db', fontSize: '14px', lineHeight: '1.6' }}>
              Platform pembelian tiket event terpercaya. Nikmati pengalaman membeli tiket dengan mudah dan aman.
            </p>
          </div>
          
          <div style={columnStyle}>
            <h4 style={headingStyle}>🔗 Quick Links</h4>
            <a href="/" style={linkStyle}>Home</a>
            <a href="#events" style={linkStyle}>Events</a>
            <a href="#about" style={linkStyle}>Tentang Kami</a>
            <a href="#contact" style={linkStyle}>Kontak</a>
          </div>
          
          <div style={columnStyle}>
            <h4 style={headingStyle}>📞 Kontak</h4>
            <p style={{ color: '#d1d5db', fontSize: '14px' }}>
              📧 support@tiketapp.com<br />
              📱 +62 812 3456 7890<br />
              🏢 Jl. Contoh No. 123, Jakarta
            </p>
          </div>
          
          <div style={columnStyle}>
            <h4 style={headingStyle}>📢 Follow Us</h4>
            <div style={{ display: 'flex', gap: '12px' }}>
              <a href="#" style={linkStyle}>Facebook</a>
              <a href="#" style={linkStyle}>Instagram</a>
              <a href="#" style={linkStyle}>Twitter</a>
            </div>
          </div>
        </div>
        
        <div style={bottomStyle}>
          <p>© {new Date().getFullYear()} TiketApp. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;