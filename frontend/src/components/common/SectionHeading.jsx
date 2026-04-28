export default function SectionHeading({ eyebrow, title, body, action }) {
  return (
    <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      <div>
        {eyebrow && <p className="text-sm font-semibold uppercase tracking-wide text-[var(--brand)]">{eyebrow}</p>}
        <h2 className="heading-display mt-2 text-3xl font-bold">{title}</h2>
        {body && <p className="mt-3 max-w-2xl text-sm text-[var(--text-soft)]">{body}</p>}
      </div>
      {action}
    </div>
  );
}
