export default function PageHeader({ eyebrow, title, description, action }) {
  return (
    <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      <div>
        {eyebrow && <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-stone-500">{eyebrow}</p>}
        <h1 className="text-3xl font-bold tracking-tight text-stone-950 md:text-4xl">{title}</h1>
        {description && <p className="mt-3 max-w-2xl text-sm leading-6 text-stone-500">{description}</p>}
      </div>
      {action}
    </div>
  );
}
