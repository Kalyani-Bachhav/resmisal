'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function AdminLoginPage() {
  const router = useRouter();
  const [creds, setCreds] = useState({ username: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (creds.username !== 'admin' || creds.password !== 'misal@123') {
      setError('Invalid username or password. Please try again.');
      return;
    }
    setLoading(true);
    await new Promise((res) => setTimeout(res, 800));
    localStorage.setItem('misall-admin', 'true');
    router.push('/admin');
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-header">
          <div className="login-logo">🌶️</div>
          <h1 className="login-title">Admin Login</h1>
          <p className="login-subtitle">Sign in to manage your Misal menu</p>
        </div>

        {error && <div className="login-error">{error}</div>}

        <form id="admin-login-form" onSubmit={handleLogin}>
          <div className="form-group">
            <label className="form-label" htmlFor="admin-username">Username</label>
            <input
              id="admin-username"
              className="form-input"
              placeholder="admin"
              value={creds.username}
              onChange={(e) => setCreds((p) => ({ ...p, username: e.target.value }))}
              required
              autoComplete="username"
            />
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="admin-password">Password</label>
            <input
              id="admin-password"
              type="password"
              className="form-input"
              placeholder="••••••••"
              value={creds.password}
              onChange={(e) => setCreds((p) => ({ ...p, password: e.target.value }))}
              required
              autoComplete="current-password"
            />
          </div>
          <button
            id="admin-login-btn"
            type="submit"
            className="btn btn-primary btn-lg"
            style={{ width: '100%', marginTop: 8 }}
            disabled={loading}
          >
            {loading ? 'Signing In…' : 'Sign In →'}
          </button>
        </form>

        <div className="login-hint">
          <strong>Demo Credentials</strong><br />
          Username: <code>admin</code> · Password: <code>misal@123</code>
        </div>
      </div>
    </div>
  );
}
