function RecommendationsPanel({ recommendations }) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
      <h2 className="text-lg font-bold text-slate-800">Recommendations</h2>
      <p className="mt-1 text-sm text-slate-500">Action items prioritized for immediate savings.</p>

      <div className="mt-4 space-y-3">
        {recommendations.map((item) => (
          <div
            key={item.text}
            className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50 px-4 py-3 transition hover:border-brand/30 hover:bg-brand/5"
          >
            <p className="text-sm font-medium text-slate-700">{item.text}</p>
            <span className="rounded-full bg-accent/15 px-3 py-1 text-xs font-semibold text-teal-700">
              {item.impact}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default RecommendationsPanel;
