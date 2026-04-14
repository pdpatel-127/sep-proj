function UploadPanel({ onUpload, processing }) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-8 shadow-card">
      <h1 className="text-2xl font-bold text-slate-800">Refyn Intake Workflow</h1>
      <p className="mt-2 max-w-2xl text-sm text-slate-500">
        Upload your storage report to simulate Refyn analysis for Vybe Healthcare systems.
      </p>

      <button
        type="button"
        onClick={onUpload}
        disabled={processing}
        className="mt-6 inline-flex items-center rounded-xl bg-brand px-5 py-3 text-sm font-semibold text-white shadow transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-70"
      >
        {processing ? "Processing Storage Data..." : "Upload Storage Report"}
      </button>

      {processing && (
        <div className="mt-5 flex items-center gap-3">
          <div className="h-5 w-5 animate-spin rounded-full border-2 border-brand border-t-transparent" />
          <p className="text-sm text-slate-600">
            Running duplicate checks, compression analysis, and inactivity scans...
          </p>
        </div>
      )}
    </section>
  );
}

export default UploadPanel;
