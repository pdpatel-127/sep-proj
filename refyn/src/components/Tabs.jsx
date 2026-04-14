const tabs = [
  { id: "duplicates", label: "Duplicates" },
  { id: "compressible", label: "Compressible Files" },
  { id: "inactive", label: "Inactive Files" },
];

function Tabs({ activeTab, onChange }) {
  return (
    <div className="flex flex-wrap gap-2 rounded-2xl border border-slate-200 bg-white p-2 shadow-card">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          type="button"
          onClick={() => onChange(tab.id)}
          className={`rounded-xl px-4 py-2 text-sm font-semibold transition ${
            activeTab === tab.id
              ? "bg-brand text-white shadow"
              : "text-slate-600 hover:bg-slate-100 hover:text-slate-800"
          }`}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}

export default Tabs;
