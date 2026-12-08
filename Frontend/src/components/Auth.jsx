import { useState } from 'react';
import axios from 'axios';

const API = import.meta.env.VITE_API_URL;

export default function Auth({ onLogin }) {
  const [isSignup, setIsSignup] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);

    try {
      const endpoint = isSignup ? '/auth/signup' : '/auth/login';
      const { data } = await axios.post(`${API}${endpoint}`, form);
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      onLogin(data.user);
    } catch (err) {
      setError(err.response?.data?.message || 'Authentication failed');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="container" style={{ maxWidth: '420px' }}>
      <h2 style={{ marginTop: 0, marginBottom: '6px' }}>
        {isSignup ? 'Student Sign Up' : 'Student Login'}
      </h2>
      <p style={{ marginTop: 0, marginBottom: '20px', color: '#64748b', fontSize: '0.95rem' }}>
        {isSignup
          ? 'Create your account to take the 10-minute test.'
          : 'Sign in to access your test dashboard and history.'}
      </p>

      {error && (
        <div className="option wrong" style={{ cursor: 'default', marginBottom: '14px' }}>
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        {isSignup && (
          <input
            type="text"
            placeholder="Full Name"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
        )}
        <input
          type="email"
          placeholder="Email Address"
          required
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
        <input
          type="password"
          placeholder="Password"
          required
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />
        <button type="submit" disabled={submitting} style={{ width: '100%' }}>
          {submitting ? 'Please wait...' : isSignup ? 'Sign Up' : 'Log In'}
        </button>
      </form>

      <p style={{ marginTop: '18px', textAlign: 'center', color: '#475569' }}>
        {isSignup ? 'Already have an account?' : "Don't have an account?"}{' '}
        <span
          style={{ color: '#2563eb', cursor: 'pointer', fontWeight: '700' }}
          onClick={() => {
            setError('');
            setIsSignup(!isSignup);
          }}
        >
          {isSignup ? 'Log In' : 'Sign Up'}
        </span>
      </p>
    </div>
  );
}