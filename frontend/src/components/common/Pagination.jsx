export default function Pagination({ page, pages, onChange }) {
  if (pages <= 1) return null;

  return (
    <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
      {Array.from({ length: pages }, (_, index) => index + 1).map((value) => (
        <button
          key={value}
          type="button"
          onClick={() => onChange(value)}
          className={`h-10 w-10 rounded-xl text-sm font-semibold transition ${
            value === page
              ? "bg-[var(--brand)] text-white"
              : "border border-[var(--line)] bg-[var(--bg-elevated)] text-[var(--text)]"
          }`}
        >
          {value}
        </button>
      ))}
    </div>
  );
}
