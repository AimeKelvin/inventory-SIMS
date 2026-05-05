import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center bg-[#F8F7F5] px-5 text-center">
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.24em] text-stone-500">404</p>
        <h1 className="mt-3 text-4xl font-bold text-stone-950">Page not found</h1>
        <p className="mt-3 text-sm text-stone-500">The page you requested does not exist.</p>
        <Link to="/spare-parts" className="btn-primary mt-6">Go spare parts</Link>
      </div>
    </main>
  );
}
