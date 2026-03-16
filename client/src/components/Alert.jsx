export default function Alert({ type = "info", title, children }) {
  const styles =
    type === "error"
      ? "border-rose-200 bg-rose-50 text-rose-900"
      : type === "success"
        ? "border-emerald-200 bg-emerald-50 text-emerald-900"
        : "border-slate-200 bg-slate-50 text-slate-900";

  return (
    <div className={`rounded-2xl border p-4 ${styles}`}>
      {title ? <div className="mb-1 text-sm font-semibold">{title}</div> : null}
      <div className="text-sm">{children}</div>
    </div>
  );
}

