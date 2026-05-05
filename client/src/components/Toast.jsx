export default function Toast({ type = 'success', message, onClose }) {
  if (!message) return null;

  const styles = type === 'error'
    ? 'border-red-200 bg-red-50 text-red-800'
    : 'border-emerald-200 bg-emerald-50 text-emerald-800';

  return (
    <div className={`mb-6 flex items-center justify-between rounded-2xl border px-4 py-3 text-sm ${styles}`}>
      <span>{message}</span>
      <button onClick={onClose} className="ml-4 font-bold opacity-70 hover:opacity-100">×</button>
    </div>
  );
}
