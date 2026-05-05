import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import Toast from '../components/Toast.jsx';

export default function Login() {
  const navigate = useNavigate();
  const { login, loading } = useAuth();
  const [form, setForm] = useState({ username: '', password: '' });
  const [error, setError] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');

    if (!form.username.trim() || !form.password.trim()) {
      setError('Please enter username and password.');
      return;
    }

    try {
      await login(form.username.trim(), form.password);
      navigate('/spare-parts');
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <main className="grid min-h-screen place-items-center bg-[#F8F7F5] px-5 py-10">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <p className="text-xs font-bold uppercase tracking-[0.24em] text-stone-500">Inventory Sims</p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight text-stone-950">Welcome back</h1>
          <p className="mt-3 text-sm text-stone-500">Login to manage stock, spare parts, and reports.</p>
        </div>

        <form onSubmit={handleSubmit} className="card p-6">
          <Toast type="error" message={error} onClose={() => setError('')} />

          <div className="space-y-5">
            <div>
              <label className="label">Username</label>
              <input
                className="input"
                value={form.username}
                onChange={(e) => setForm({ ...form, username: e.target.value })}
                placeholder="aime"
              />
            </div>
            <div>
              <label className="label">Password</label>
              <input
                className="input"
                type="password"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                placeholder="••••••••"
              />
            </div>
            <button disabled={loading} className="btn-primary w-full">
              {loading ? 'Signing in...' : 'Sign in'}
            </button>
          </div>
        </form>

        <p className="mt-6 text-center text-sm text-stone-500">
          No account? <Link to="/register" className="font-semibold text-stone-950 underline">Create one</Link>
        </p>
      </div>
    </main>
  );
}
