export default function StatCard({ label, value, hint }) {
  return (
    <div className="card p-6">
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-stone-500">{label}</p>
      <p className="mt-4 text-3xl font-bold text-stone-950">{value}</p>
      {hint && <p className="mt-2 text-sm text-stone-500">{hint}</p>}
    </div>
  );
}
