export const dashboardMetrics = [
  { label: "Total Files Analyzed", value: "12,480", hint: "Across 8 systems" },
  { label: "Duplicate Files Found", value: "1,124", hint: "9.0% duplication rate" },
  { label: "Storage Waste Identified (GB)", value: "148 GB", hint: "Actionable this quarter" },
  { label: "Estimated Annual Savings ($)", value: "$21,360", hint: "Based on current storage plan" },
];

export const duplicateFiles = [
  {
    fileName: "Ultrasound_Abdomen_0924.dcm",
    type: "Ultrasound",
    department: "Radiology",
    size: "240 MB",
    status: "Needs merge",
  },
  {
    fileName: "Chest_XRay_ER_1021.dcm",
    type: "X-ray",
    department: "ER",
    size: "185 MB",
    status: "Exact duplicate",
  },
  {
    fileName: "Discharge_Summary.pdf",
    type: "PDF",
    department: "Care Ops",
    size: "3.2 MB",
    status: "Needs review",
  },
  {
    fileName: "Cardiology_Report_Final.pdf",
    type: "PDF",
    department: "Cardiology",
    size: "5.6 MB",
    status: "Exact duplicate",
  },
];

export const compressibleFiles = [
  {
    fileName: "MRI_Brain_Contrast_2025_Archive.dcm",
    type: "MRI",
    department: "Neurology",
    currentSize: "1.8 GB",
    reducedSize: "1.1 GB",
    reduction: "39%",
  },
  {
    fileName: "CT_Chest_Followup_0931.dcm",
    type: "CT",
    department: "Pulmonology",
    currentSize: "2.2 GB",
    reducedSize: "1.4 GB",
    reduction: "36%",
  },
  {
    fileName: "Ultrasound_Abdomen_0924.dcm",
    type: "Ultrasound",
    department: "Radiology",
    currentSize: "240 MB",
    reducedSize: "170 MB",
    reduction: "29%",
  },
];

export const inactiveFiles = [
  {
    fileName: "Legacy_EKG_Batch_2019.zip",
    type: "Archive",
    department: "Cardiology",
    size: "5.4 GB",
    lastAccessed: "2023-07-18",
    action: "Archive",
  },
  {
    fileName: "Old_Discharge_Exports_2020.csv",
    type: "CSV",
    department: "Care Ops",
    size: "620 MB",
    lastAccessed: "2022-11-03",
    action: "Delete",
  },
  {
    fileName: "ER_Imaging_Transfer_Backup_01.tar",
    type: "Backup",
    department: "ER",
    size: "8.8 GB",
    lastAccessed: "2021-12-22",
    action: "Archive",
  },
];

export const savingsSummary = {
  totalStorageSaved: "118 GB",
  monthlySavings: "$1,780",
  annualSavings: "$21,360",
  bars: [
    { label: "Duplicates", value: 32, amount: "18 GB" },
    { label: "Compression", value: 68, amount: "40 GB" },
    { label: "Inactive Archiving", value: 100, amount: "60 GB" },
  ],
};

export const recommendations = [
  { text: "Remove 120 duplicate files", impact: "Save 18 GB" },
  { text: "Compress imaging files", impact: "Save 40 GB" },
  { text: "Archive unused files", impact: "Save 60 GB" },
];
