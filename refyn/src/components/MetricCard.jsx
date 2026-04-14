function MetricCard({ label, value, hint }) {
  return (
    <article className="rounded-2xl border border-slate-100 bg-white p-5 shadow-card transition hover:-translate-y-0.5">
      <p className="text-sm font-medium text-slate-500">{label}</p>
      <p className="mt-3 text-3xl font-bold tracking-tight text-slate-800">{value}</p>
      <p className="mt-2 text-xs text-slate-500">{hint}</p>
    </article>
  );
}

export default MetricCard;
