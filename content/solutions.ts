// The three product lines, with the content from the current product pages.

export type Solution = {
  slug: "banking" | "oil-gas" | "logistics";
  index: string;
  industry: string;
  product: string;
  headline: string;
  summary: string;
};

export const solutions: Solution[] = [
  {
    slug: "banking",
    index: "01",
    industry: "Banking",
    product: "Self-Service Banking Suite",
    headline: "Run every ATM, cash deposit machine and branch vault from one place.",
    summary:
      "Self-service software for banks and service providers: terminal software distribution, cash management, balancing, reconciliation, disputes and transaction analytics.",
  },
  {
    slug: "oil-gas",
    index: "02",
    industry: "Oil & Gas",
    product: "eSHEAMS Action Tracking",
    headline: "Close out every safety, health and environment action — with a trail.",
    summary:
      "A workflow system that tracks HAZOP, HAZID and risk-assessment action items from assignment to close-out, with notifications and dashboards.",
  },
  {
    slug: "logistics",
    index: "03",
    industry: "Logistics",
    product: "TTracker",
    headline: "Know where every tyre is, and what it is costing you.",
    summary:
      "RFID-based tyre and inventory management that follows each tyre from entry to disposal and turns its data into cost decisions.",
  },
];

// ---- Banking ---------------------------------------------------------------

export const bankingModules = [
  {
    id: "software",
    title: "Software Management",
    body: "Automates file transfer between Self-Service Terminals (SSTs) and central servers — journal files, camera files, software updates and promotional content.",
    detail: "OS/2, Windows and Linux terminals",
  },
  {
    id: "cash",
    title: "Cash Management",
    body: "Monitors cash levels across ATMs, cash deposit machines, teller counters and branch vaults, with a role-based cash indent workflow.",
    detail: "Extendable to third-party cash service providers",
  },
  {
    id: "balancing",
    title: "Replenishment Balancing",
    body: "Compares local totals, admin totals and Cash Balancing Reports and flags every terminal with a variance.",
    detail: "Variance exceptions, not spreadsheets",
  },
  {
    id: "recon",
    title: "Transaction Reconciliation",
    body: "2-way, 3-way and 4-way reconciliation across SST journals, switch logs, cash reports and GL logs.",
    detail: "Journal · Switch · Cash · GL",
  },
  {
    id: "dispute",
    title: "Dispute Management",
    body: "A workflow for reactive (customer-reported) and proactive (system-detected) disputes, from complaint registration to case closure.",
    detail: "Register → investigate → resolve → close",
  },
  {
    id: "transactions",
    title: "Transaction Management",
    body: "Per-terminal analysis with real-time cash position, configurable thresholds, traffic-light status and breakdowns by transaction type and withdrawal pattern.",
    detail: "Real-time cash position",
  },
];

export const reconSources = ["SST journal", "Switch log", "Cash report", "GL log"];

// ---- Oil & Gas -------------------------------------------------------------

export const eSheams = {
  sources: ["HAZOP", "HAZID", "Construction risk assessments", "Safety studies", "Meetings"],
  steps: [
    { title: "Configure", body: "A project administrator sets up the project parameters, disciplines and approvers." },
    { title: "Import", body: "Action items are imported from an Excel list — no re-keying." },
    { title: "Assign & notify", body: "Items are auto-assigned by discipline and the responsible parties are notified by email." },
    { title: "Track & close", body: "Dashboards, status alerts and approver workflows carry each item through to close-out." },
  ],
  features: [
    "Multi-country, multi-organisation, multi-language, multi-project",
    "Central repository for all action items",
    "Role-based access for each function",
    "Auto-assignment by discipline",
    "Re-route or pull back items",
    "Approver workflows",
    "Dashboards, progress monitoring and status alerts",
    "Filters for custom summaries",
    "Trend and histogram analysis",
    "Export and print",
    "Project archival",
    "Easy deployment, including on the cloud",
  ],
  benefits: [
    "Secure and user-friendly",
    "Data integrity and accountability",
    "Cost savings through automation",
    "A single point of reference",
    "Traceability for every item",
    "Customised reporting",
    "Highly configurable",
    "Platform independent",
  ],
};

// ---- Logistics -------------------------------------------------------------

export const tTracker = {
  costPoint: "After fuel, tyres are a fleet operator's second-largest cost.",
  lifecycle: [
    { title: "Entry", body: "Each tyre is tagged with RFID the moment it enters stock." },
    { title: "Stock control", body: "Find and count inventory in a fraction of the time, with accurate, visible stock levels." },
    { title: "In service & maintenance", body: "Every fitment, rotation and inspection is recorded against the tyre." },
    { title: "Disposal", body: "Retirement closes the record — with the full history behind the decision." },
  ],
  measures: [
    { label: "Pressure", body: "Captured at each inspection" },
    { label: "Temperature", body: "Tracked alongside pressure" },
    { label: "Tread depth", body: "The wear signal behind replacement" },
  ],
  outcomes: ["Condition", "Performance", "Return on investment"],
};
