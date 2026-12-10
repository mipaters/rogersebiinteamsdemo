/* =====================================================================
   PERSONAS + STRATEGIC PRIORITIES
   Names/titles are from Rogers' public leadership page. Set
   USE_ROLE_TITLES_ONLY = true (or toggle in Settings) to anonymise.
   Strategic priorities are ILLUSTRATIVE: replace with Rogers' approved goals.
   ===================================================================== */
window.EBI = window.EBI || {};

EBI.DEMO_DATE = new Date(2026, 11, 8, 7, 0); // Tue Dec 8 2026, 7:00 AM ET
EBI.DATA_AS_OF = "Mon Dec 7, 2026 · 11:59 PM ET (D-1, frozen)";

EBI.PRIORITIES = {
  growth:   { label: "Grow wireless & cable profitably", color: "#DA291C" },
  network:  { label: "Best, most reliable network",      color: "#0B6E99" },
  cx:       { label: "Customer experience & first-time-right", color: "#7A3FB3" },
  media:    { label: "Unlock sports & media value",      color: "#C27A00" },
  capital:  { label: "Disciplined capital & deleveraging", color: "#2E7D32" },
  people:   { label: "Engaged, safe & secure company",   color: "#5B5FC7" }
};

EBI.PERSONAS = [
  { id: "ceo",  role: "CEO",  name: "Tony Staffieri",        title: "President & Chief Executive Officer",
    initials: "TS", color: "#DA291C", lens: "Enterprise performance, growth and shareholder value",
    reports: ["Glenn Brandt (CFO)", "Mahes Wickramasinghe (Group Operations)", "Bret Leech (Residential)", "Anne Martin-Vachon (Wireless)"] },
  { id: "cfo",  role: "CFO",  name: "Glenn Brandt",          title: "Chief Financial Officer",
    initials: "GB", color: "#2E7D32", lens: "Revenue, EBITDA, free cash flow, capital and leverage",
    reports: ["VP FP&A", "VP Treasury", "VP Investor Relations", "Controller"] },
  { id: "coo",  role: "COO",  name: "Mahes Wickramasinghe",  title: "President, Group Operations",
    initials: "MW", color: "#C27A00", lens: "Field, care, fulfilment, procurement and operating cost",
    reports: ["SVP Field Operations", "SVP Customer Care", "SVP Procurement", "SVP Retail Ops"] },
  { id: "wireless", role: "Wireless", name: "Anne Martin-Vachon", title: "President, Wireless (Rogers, Fido, chatr)",
    initials: "AM", color: "#B0005E", lens: "Postpaid growth, churn, ARPU, device promotions and retail experience",
    reports: ["SVP Sales, Wireless", "GM, Fido", "GM, chatr", "SVP Retail Ops"] },
  { id: "cto",  role: "CTO",  name: "Mark Kennedy",          title: "Chief Technology Officer",
    initials: "MK", color: "#0B6E99", lens: "Network reliability, 5G and fibre build, autonomous operations",
    reports: ["SVP Network Operations (NOC)", "SVP Access Engineering", "SVP Core & Transport", "VP Network Planning"] },
  { id: "cio",  role: "CIO",  name: "Iain Kennedy",          title: "Chief Information & Cyber Security Officer · CIO lens",
    initials: "IK", color: "#7A3FB3", lens: "Digital experience, IT reliability, cloud cost and AI adoption",
    reports: ["VP Digital Platforms", "VP Enterprise Apps", "VP Cloud & Infrastructure", "VP Data & AI"] },
  { id: "ciso", role: "CISO", name: "Iain Kennedy",          title: "Chief Information & Cyber Security Officer · CISO lens",
    initials: "IK", color: "#37474F", lens: "Fraud, threat, vulnerability and third-party cyber risk",
    reports: ["VP Security Operations", "VP Fraud Prevention", "Director Threat Intel", "Director GRC"] },
  { id: "chro", role: "CHRO", name: "Marisa Fabiano",        title: "Chief Human Resources Officer",
    initials: "MF", color: "#5B5FC7", lens: "Talent, frontline capacity, engagement, safety and AI skilling",
    reports: ["VP Talent Acquisition", "VP HR Business Partners", "VP Total Rewards", "Director Health & Safety"] }
];

EBI.USE_ROLE_TITLES_ONLY = false;
EBI.displayName = p => EBI.USE_ROLE_TITLES_ONLY ? `Rogers ${p.role}` : p.name;
EBI.firstName   = p => EBI.USE_ROLE_TITLES_ONLY ? p.role : p.name.split(" ")[0];
