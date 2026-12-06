// From the current Customer List page. Names only — add logos only with each company's permission.

export const partners = [
  "NCR",
  "Prizm Payment",
  "Euronet Worldwide",
  "Wincor Nixdorf",
  "Diebold",
  "CL Systems",
  "Interdeals Automation",
  "Confictura Solution Technologies",
  "PT Argenta Adhiloka Pratama",
  "ElectraCard Services",
  "FIS Payments",
  "Fritz & Macziol Asia, Inc.",
  "Intelligent Touch Corporation",
  "AUTORFID Solutions Sdn. Bhd.",
  "Gunina Solutions Sdn. Bhd.",
  "Sensorlink Sdn. Bhd.",
];

export const customersByCountry: { country: string; code: string; names: string[] }[] = [
  {
    country: "Malaysia",
    code: "MY",
    names: [
      "Malayan Banking Berhad",
      "RHB Bank",
      "Bank Simpanan Nasional",
      "OCBC Bank",
      "Affin Bank Berhad",
      "POS Malaysia",
      "JPJ Malaysia",
    ],
  },
  {
    country: "India",
    code: "IN",
    names: [
      "State Bank of India",
      "HDFC Bank",
      "Punjab National Bank",
      "Citibank India",
      "DBS India",
      "IndusInd Bank",
      "Corporation Bank",
      "Axis Bank",
      "Kotak Mahindra Bank",
      "Standard Chartered Bank",
      "ING Vysya Bank",
      "Catholic Syrian Bank",
      "Yes Bank",
      "The Thane Janata Sahakari Bank Ltd",
      "Dena Bank",
      "Indian Overseas Bank",
      "Andhra Bank",
      "IDBI Bank",
      "Canara Bank",
      "Indian Bank",
      "Bank of Maharashtra",
      "Syndicate Bank",
      "State Bank of Bikaner & Jaipur",
      "Vijaya Bank",
      "United Bank of India",
      "UCO Bank",
      "State Bank of Mysore",
      "Bank of Baroda",
      "Union Bank",
      "Oriental Bank of Commerce",
      "Central Bank of India",
      "Bank of India",
      "Punjab & Sind Bank",
      "State Bank of Hyderabad",
      "Allahabad Bank",
    ],
  },
  {
    country: "Philippines",
    code: "PH",
    names: [
      "Bank of the Philippine Islands",
      "Metrobank",
      "Philippine Savings Bank",
      "Philippine Veterans Bank",
      "China Bank",
      "Security Bank",
      "United Coconut Planters Bank",
      "Robinsons Bank",
    ],
  },
  {
    country: "Indonesia",
    code: "ID",
    names: [
      "Commonwealth Bank",
      "Bank Internasional Indonesia",
      "Panin Bank",
      "BPD Sultra",
      "PT Collega Inti Pratama",
    ],
  },
  {
    country: "Thailand",
    code: "TH",
    names: ["Bangkok Bank", "Krung Thai Bank", "Government Savings Bank", "Thanachart Bank"],
  },
];

export const customerCount = customersByCountry.reduce((n, c) => n + c.names.length, 0);
export const countryCount = customersByCountry.length;

/** Rounded down to the nearest 10 for headline use ("50+"), since the published list is not exhaustive. */
export const customerCountRounded = Math.floor(customerCount / 10) * 10;
