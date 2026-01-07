import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import useForm from '../hooks/useForm';
import { authAPI } from '../services/endPoints';
import Button from '../components/Button';

const LoginPage = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [isLogin, setIsLogin] = useState(true);
  const [apiError, setApiError] = useState('');
  const [loading, setLoading] = useState(false);

  const validate = (values) => {
    const errors = {};
    
    if (!values.email) {
      errors.email = 'Email harus diisi';
    } else if (!/\S+@\S+\.\S+/.test(values.email)) {
      errors.email = 'Email tidak valid';
    }
    
    if (!values.password) {
      errors.password = 'Password harus diisi';
    } else if (values.password.length < 6) {
      errors.password = 'Password minimal 6 karakter';
    }
    
    if (!isLogin) {
      if (!values.name) {
        errors.name = 'Nama harus diisi';
      }
      
      if (values.password !== values.confirmPassword) {
        errors.confirmPassword = 'Password tidak cocok';
      }
    }
    
    return errors;
  };

  const { values, errors, handleChange, handleSubmit } = useForm({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  }, validate);

  const onSubmit = async () => {
    setApiError('');
    setLoading(true);
    
    try {
      if (isLogin) {
        // Login
        const response = await authAPI.login({
          email: values.email,
          password: values.password,
        });
        
        const { token, user } = response.data;
        login(user, token);
        navigate('/');
      } else {
        // Register
        const response = await authAPI.register({
          name: values.name,
          email: values.email,
          password: values.password,
        });
        
        const { token, user } = response.data;
        login(user, token);
        navigate('/');
      }
    } catch (error) {
      setApiError(error.response?.data?.message || 'Terjadi kesalahan');
    } finally {
      setLoading(false);
    }
  };

  const containerStyle = {
    maxWidth: '400px',
    margin: '40px auto',
    padding: '30px',
    backgroundColor: 'white',
    borderRadius: '12px',
    boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
  };

  const titleStyle = {
    fontSize: '28px',
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: '8px',
    textAlign: 'center',
  };

  const subtitleStyle = {
    fontSize: '16px',
    color: '#6b7280',
    marginBottom: '30px',
    textAlign: 'center',
  };

  const inputStyle = {
    width: '100%',
    padding: '12px 16px',
    border: `1px solid ${errors.email || errors.password || errors.name || errors.confirmPassword ? '#ef4444' : '#d1d5db'}`,
    borderRadius: '6px',
    fontSize: '16px',
    marginBottom: '4px',
  };

  const errorStyle = {
    color: '#ef4444',
    fontSize: '14px',
    marginBottom: '16px',
  };

  const switchStyle = {
    textAlign: 'center',
    marginTop: '20px',
    color: '#6b7280',
  };

  const linkStyle = {
    color: '#3b82f6',
    cursor: 'pointer',
    fontWeight: '500',
  };

  return (
    <div style={containerStyle}>
      <h2 style={titleStyle}>
        {isLogin ? '👋 Selamat Datang Kembali' : '🎉 Bergabung dengan Kami'}
      </h2>
      <p style={subtitleStyle}>
        {isLogin ? 'Masuk ke akun Anda untuk melanjutkan' : 'Buat akun baru untuk mulai membeli tiket'}
      </p>

      {apiError && (
        <div style={{
          backgroundColor: '#fee2e2',
          color: '#991b1b',
          padding: '12px',
          borderRadius: '6px',
          marginBottom: '20px',
          fontSize: '14px',
        }}>
          ❌ {apiError}
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)}>
        {!isLogin && (
          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', marginBottom: '8px', color: '#4b5563', fontWeight: '500' }}>
              Nama Lengkap
            </label>
            <input
              type="text"
              name="name"
              value={values.name}
              onChange={handleChange}
              placeholder="Masukkan nama lengkap"
              style={inputStyle}
            />
            {errors.name && <div style={errorStyle}>{errors.name}</div>}
          </div>
        )}

        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'block', marginBottom: '8px', color: '#4b5563', fontWeight: '500' }}>
            Email
          </label>
          <input
            type="email"
            name="email"
            value={values.email}
            onChange={handleChange}
            placeholder="contoh@email.com"
            style={inputStyle}
          />
          {errors.email && <div style={errorStyle}>{errors.email}</div>}
        </div>

        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'block', marginBottom: '8px', color: '#4b5563', fontWeight: '500' }}>
            Password
          </label>
          <input
            type="password"
            name="password"
            value={values.password}
            onChange={handleChange}
            placeholder="Minimal 6 karakter"
            style={inputStyle}
          />
          {errors.password && <div style={errorStyle}>{errors.password}</div>}
        </div>

        {!isLogin && (
          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', marginBottom: '8px', color: '#4b5563', fontWeight: '500' }}>
              Konfirmasi Password
            </label>
            <input
              type="password"
              name="confirmPassword"
              value={values.confirmPassword}
              onChange={handleChange}
              placeholder="Ulangi password"
              style={inputStyle}
            />
            {errors.confirmPassword && <div style={errorStyle}>{errors.confirmPassword}</div>}
          </div>
        )}

        <Button
          type="submit"
          variant="primary"
          size="large"
          fullWidth
          disabled={loading}
        >
          {loading ? 'Memproses...' : (isLogin ? 'Masuk' : 'Daftar')}
        </Button>
      </form>

      <div style={switchStyle}>
        <span>
          {isLogin ? 'Belum punya akun?' : 'Sudah punya akun?'}
        </span>
        <span
          style={linkStyle}
          onClick={() => {
            setIsLogin(!isLogin);
            setApiError('');
          }}
        >
          {isLogin ? ' Daftar di sini' : ' Masuk di sini'}
        </span>
      </div>
    </div>
  );
};

export default LoginPage;