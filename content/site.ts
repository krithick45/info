// Company-wide details. Edit here; every page reads from this file.

export const site = {
  name: "InfoMindz",
  legalName: "InfoMindz R&D Sdn. Bhd. (594493-H)",
  url: "https://infomindz.com",
  tagline: "Making transactions effortless.",
  description:
    "InfoMindz builds self-service banking software, oil & gas action tracking and RFID logistics systems for banks and enterprises across Asia Pacific — since 2002.",
  foundedYear: 2002,
  region: "Asia Pacific",

  contact: {
    email: "sales@infomindz.com",
    phone: "+603-8319 5690",
    phoneHref: "tel:+60383195690",
    fax: "+603-8319 5699",
    address: ["C-2-16, CoPlace 2", "2260 Jalan Usahawan 1", "63000 Cyberjaya", "Selangor, Malaysia"],
    mapUrl: "https://www.google.com/maps/search/?api=1&query=CoPlace+2+2260+Jalan+Usahawan+1+Cyberjaya",
  },

  links: {
    // Legal pages still live on the current site. Move them over, then point these at /terms and /privacy.
    terms: "https://infomindz.com/terms_conditions.html",
    privacy: "https://infomindz.com/privay_policy.html",
  },

  nav: [
    { label: "Home", href: "/" },
    { label: "Solutions", href: "/#solutions" },
    { label: "Customers", href: "/customers/" },
    { label: "About", href: "/about/" },
    { label: "Contact", href: "/contact/" },
  ],

  // "InfoMindz believes in providing…" (from the current home page)
  commitments: [
    { title: "Continuous improvement", body: "Products that keep getting better release after release, shaped by how our customers actually use them." },
    { title: "Ease of use", body: "Software that branch staff, operators and engineers can pick up without a manual open on the desk." },
    { title: "Vendor-neutral applications", body: "Works across ATM and terminal brands, so you are never locked in to one hardware supplier." },
    { title: "State-of-the-art technology", body: "Built with current development tools and platforms, and kept that way." },
    { title: "Proven project management", body: "Methodologies refined over two decades of bank and enterprise roll-outs." },
  ],

  // From the current About Us page
  values: ["Integrity", "Responsiveness", "Excellence", "Innovation"],
  successDrivers: [
    { title: "Consultative approach", body: "We start with your operation and your constraints, not with a product pitch." },
    { title: "Business and technology understanding", body: "Our team speaks both banking operations and software engineering." },
    { title: "Focus on innovation", body: "We look for the better way to do it, not just the familiar way." },
    { title: "Integrity and responsibility", body: "We own what we ship and stand behind it after go-live." },
  ],
};

export const yearsInBusiness = new Date().getFullYear() - site.foundedYear;
