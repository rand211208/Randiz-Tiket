import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Button from './Button';

const Navbar = () => {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();

  const navbarStyle = {
    backgroundColor: 'white',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    padding: '16px 0',
    position: 'sticky',
    top: 0,
    zIndex: 1000,
  };

  const containerStyle = {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 20px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  };

  const logoStyle = {
    fontSize: '24px',
    fontWeight: 'bold',
    color: '#3b82f6',
    textDecoration: 'none',
  };

  const navLinksStyle = {
    display: 'flex',
    gap: '24px',
    alignItems: 'center',
  };

  const linkStyle = {
    textDecoration: 'none',
    color: '#4b5563',
    fontWeight: '500',
    fontSize: '16px',
    transition: 'color 0.3s ease',
  };

  const userInfoStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav style={navbarStyle}>
      <div style={containerStyle}>
        <Link to="/" style={logoStyle}>
          🎫 Randiz Tiket
        </Link>
        
        <div style={navLinksStyle}>
          <Link to="/" style={linkStyle}>
            🏠 Home
          </Link>

            {isAuthenticated && (
              <Link to="/history" style={linkStyle}>
                  📜 History
                </Link>
              )}

          
          {isAuthenticated ? (
            <>
              <div style={userInfoStyle}>
                <span style={{ color: '#6b7280' }}>
                  👋 Halo, <strong>{user?.name}</strong>
                </span>
                <Button 
                  variant="outline" 
                  size="small" 
                  onClick={handleLogout}
                >
                  Logout
                </Button>
              </div>
            </>
          ) : (
            <Button 
              variant="primary" 
              size="small" 
              onClick={() => navigate('/login')}
            >
              Login
            </Button>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;