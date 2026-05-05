export default function EmptyState({ title = 'No records yet', message = 'Add your first record to see it here.' }) {
  return (
    <div className="rounded-3xl border border-dashed border-stone-300 bg-stone-50 px-6 py-12 text-center">
      <p className="text-base font-semibold text-stone-950">{title}</p>
      <p className="mt-2 text-sm text-stone-500">{message}</p>
    </div>
  );
}
