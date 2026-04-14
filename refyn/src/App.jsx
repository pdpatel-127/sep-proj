import { useEffect, useMemo, useState } from "react";
import DataTable from "./components/DataTable";
import Logo from "./components/Logo";
import MetricCard from "./components/MetricCard";
import RecommendationsPanel from "./components/RecommendationsPanel";
import SavingsImpact from "./components/SavingsImpact";
import Tabs from "./components/Tabs";
import UploadPanel from "./components/UploadPanel";
import {
  compressibleFiles,
  dashboardMetrics,
  duplicateFiles,
  inactiveFiles,
  recommendations,
  savingsSummary,
} from "./data/mockData";

const tableConfig = {
  duplicates: {
    title: "Duplicate File Insights",
    description: "Identify exact and near-duplicate records across departments.",
    columns: [
      { key: "fileName", label: "File Name" },
      { key: "type", label: "Type" },
      { key: "department", label: "Department" },
      { key: "size", label: "Size" },
      { key: "status", label: "Duplicate Status" },
    ],
    rows: duplicateFiles,
  },
  compressible: {
    title: "Compressible Imaging Files",
    description: "Large files with safe reduction opportunities.",
    columns: [
      { key: "fileName", label: "File Name" },
      { key: "type", label: "Type" },
      { key: "department", label: "Department" },
      { key: "currentSize", label: "Current Size" },
      { key: "reducedSize", label: "Estimated Reduced Size" },
      { key: "reduction", label: "% Reduction" },
    ],
    rows: compressibleFiles,
  },
  inactive: {
    title: "Inactive Files",
    description: "Files with low access frequency and archival potential.",
    columns: [
      { key: "fileName", label: "File Name" },
      { key: "type", label: "Type" },
      { key: "department", label: "Department" },
      { key: "size", label: "Size" },
      { key: "lastAccessed", label: "Last Accessed" },
      { key: "action", label: "Suggested Action" },
    ],
    rows: inactiveFiles,
  },
};

function App() {
  const [activeTab, setActiveTab] = useState("duplicates");
  const [searchTerm, setSearchTerm] = useState("");
  const [typeFilter, setTypeFilter] = useState("All");
  const [departmentFilter, setDepartmentFilter] = useState("All");
  const [hasUploaded, setHasUploaded] = useState(false);
  const [processing, setProcessing] = useState(false);

  const activeData = tableConfig[activeTab];
  const allTypes = useMemo(
    () => ["All", ...new Set(activeData.rows.map((row) => row.type))],
    [activeData]
  );
  const allDepartments = useMemo(
    () => ["All", ...new Set(activeData.rows.map((row) => row.department))],
    [activeData]
  );

  const filteredRows = useMemo(
    () =>
      activeData.rows.filter((row) => {
        const matchesSearch = Object.values(row).join(" ").toLowerCase().includes(searchTerm.toLowerCase());
        const matchesType = typeFilter === "All" || row.type === typeFilter;
        const matchesDepartment = departmentFilter === "All" || row.department === departmentFilter;
        return matchesSearch && matchesType && matchesDepartment;
      }),
    [activeData.rows, searchTerm, typeFilter, departmentFilter]
  );

  useEffect(() => {
    setSearchTerm("");
    setTypeFilter("All");
    setDepartmentFilter("All");
  }, [activeTab]);

  const startUpload = () => {
    setProcessing(true);
    setTimeout(() => {
      setHasUploaded(true);
      setProcessing(false);
    }, 1800);
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <nav className="border-b border-slate-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Logo />
          <div className="rounded-full bg-brand/10 px-4 py-2 text-sm font-semibold text-brand">
            Vybe Healthcare Workspace
          </div>
        </div>
      </nav>

      <main className="mx-auto max-w-7xl space-y-6 px-6 py-8">
        {!hasUploaded && (
          <UploadPanel onUpload={startUpload} processing={processing} />
        )}

        {hasUploaded && (
          <>
            <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
              <h1 className="text-3xl font-bold tracking-tight text-slate-800">
                Welcome back, Vybe Healthcare
              </h1>
              <p className="mt-2 text-sm text-slate-500">
                Here&apos;s your data efficiency overview.
              </p>

              <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {dashboardMetrics.map((metric) => (
                  <MetricCard key={metric.label} {...metric} />
                ))}
              </div>
            </section>

            <section className="space-y-4">
              <Tabs activeTab={activeTab} onChange={setActiveTab} />
              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card">
                <h2 className="text-lg font-bold text-slate-800">{activeData.title}</h2>
                <p className="mt-1 text-sm text-slate-500">{activeData.description}</p>

                <div className="mt-4 grid gap-3 md:grid-cols-3">
                  <input
                    type="search"
                    value={searchTerm}
                    onChange={(event) => setSearchTerm(event.target.value)}
                    placeholder="Search files, type, department..."
                    className="rounded-xl border border-slate-200 px-3 py-2 text-sm focus:border-brand focus:outline-none"
                  />

                  <select
                    value={typeFilter}
                    onChange={(event) => setTypeFilter(event.target.value)}
                    className="rounded-xl border border-slate-200 px-3 py-2 text-sm focus:border-brand focus:outline-none"
                  >
                    {allTypes.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>

                  <select
                    value={departmentFilter}
                    onChange={(event) => setDepartmentFilter(event.target.value)}
                    className="rounded-xl border border-slate-200 px-3 py-2 text-sm focus:border-brand focus:outline-none"
                  >
                    {allDepartments.map((department) => (
                      <option key={department} value={department}>
                        {department}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="mt-4">
                  <DataTable columns={activeData.columns} rows={filteredRows} />
                </div>
              </div>
            </section>

            <section className="grid gap-5 lg:grid-cols-3">
              <div className="lg:col-span-2">
                <SavingsImpact savings={savingsSummary} />
              </div>
              <RecommendationsPanel recommendations={recommendations} />
            </section>
          </>
        )}
      </main>
    </div>
  );
}

export default App;
