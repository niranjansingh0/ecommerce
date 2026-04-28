export default function Loader({ label = "Loading..." }) {
  return (
    <div className="flex min-h-[200px] items-center justify-center">
      <div className="flex items-center gap-3 rounded-2xl border border-[var(--line)] bg-[var(--bg-elevated)] px-5 py-4 shadow-soft">
        <div className="h-5 w-5 animate-spin rounded-full border-2 border-slate-300 border-t-[var(--brand)]" />
        <span className="text-sm font-medium text-[var(--text-soft)]">{label}</span>
      </div>
    </div>
  );
}
