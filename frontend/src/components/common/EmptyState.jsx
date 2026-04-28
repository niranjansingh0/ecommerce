export default function EmptyState({ title, body, action }) {
  return (
    <div className="panel rounded-3xl p-10 text-center shadow-soft">
      <h3 className="heading-display text-2xl font-bold">{title}</h3>
      <p className="mx-auto mt-3 max-w-lg text-sm text-[var(--text-soft)]">{body}</p>
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}
