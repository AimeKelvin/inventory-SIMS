import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import Toast from '../components/Toast.jsx';

export default function Register() {
  const navigate = useNavigate();
  const { register, loading } = useAuth();
  const [form, setForm] = useState({ username: '', password: '', confirm: '' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!form.username.trim() || !form.password.trim()) return setError('Please fill all fields.');
    if (form.password.length < 4) return setError('Password should be at least 4 characters.');
    if (form.password !== form.confirm) return setError('Passwords do not match.');

    try {
      await register(form.username.trim(), form.password);
      setSuccess('Account created. You can login now.');
      setTimeout(() => navigate('/login'), 700);
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <main className="grid min-h-screen place-items-center bg-[#F8F7F5] px-5 py-10">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <p className="text-xs font-bold uppercase tracking-[0.24em] text-stone-500">Inventory Sims</p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight text-stone-950">Create account</h1>
          <p className="mt-3 text-sm text-stone-500">Add a user for the inventory system.</p>
        </div>

        <form onSubmit={handleSubmit} className="card p-6">
          <Toast type="error" message={error} onClose={() => setError('')} />
          <Toast message={success} onClose={() => setSuccess('')} />

          <div className="space-y-5">
            <div>
              <label className="label">Username</label>
              <input className="input" value={form.username} onChange={(e) => setForm({ ...form, username: e.target.value })} />
            </div>
            <div>
              <label className="label">Password</label>
              <input className="input" type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
            </div>
            <div>
              <label className="label">Confirm Password</label>
              <input className="input" type="password" value={form.confirm} onChange={(e) => setForm({ ...form, confirm: e.target.value })} />
            </div>
            <button disabled={loading} className="btn-primary w-full">
              {loading ? 'Creating...' : 'Create account'}
            </button>
          </div>
        </form>

        <p className="mt-6 text-center text-sm text-stone-500">
          Already have an account? <Link to="/login" className="font-semibold text-stone-950 underline">Login</Link>
        </p>
      </div>
    </main>
  );
}
