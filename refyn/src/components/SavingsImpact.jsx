function SavingsImpact({ savings }) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
      <h2 className="text-lg font-bold text-slate-800">Savings + Impact</h2>
      <p className="mt-1 text-sm text-slate-500">
        Clear financial impact across duplicate cleanup, compression, and archiving.
      </p>

      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        <div className="rounded-xl bg-brand/10 p-3">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Storage Saved</p>
          <p className="mt-2 text-xl font-bold text-slate-800">{savings.totalStorageSaved}</p>
        </div>
        <div className="rounded-xl bg-accent/10 p-3">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Monthly Savings</p>
          <p className="mt-2 text-xl font-bold text-slate-800">{savings.monthlySavings}</p>
        </div>
        <div className="rounded-xl bg-slate-100 p-3">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Annual Savings</p>
          <p className="mt-2 text-xl font-bold text-slate-800">{savings.annualSavings}</p>
        </div>
      </div>

      <div className="mt-6 space-y-4">
        {savings.bars.map((bar) => (
          <div key={bar.label}>
            <div className="mb-1 flex items-center justify-between text-sm">
              <span className="font-medium text-slate-700">{bar.label}</span>
              <span className="text-slate-500">{bar.amount}</span>
            </div>
            <div className="h-2.5 rounded-full bg-slate-100">
              <div className="h-2.5 rounded-full bg-brand" style={{ width: `${bar.value}%` }} />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default SavingsImpact;
