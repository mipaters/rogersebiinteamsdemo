/* =====================================================================
   DAILY BRIEF CONTENT — one brief per persona.
   ALL INTERNAL NUMBERS ARE SYNTHETIC / ILLUSTRATIVE.
   Public news items flagged verified:true were real headlines at build
   time (Dec 2026); everything else is a labelled sample headline that the
   Outside-in Research Agent would replace with a live feed.
   Story pattern (from the Comcast Morning Brief work):
     what changed -> why it matters (mapped to a strategic priority)
     -> evidence-backed drivers -> what we don't know yet -> next question
   ===================================================================== */
window.EBI = window.EBI || {};

const NEWS = {
  crtc: { headline: "CRTC dismisses Telus undue-preference complaint against Rogers, but proposes 'commercially reasonable access' to Rogers radio ad inventory",
    source: "The Canadian Press via CityNews", date: "Dec 4, 2026", verified: true,
    url: "https://toronto.citynews.ca/2026/12/04/rogers-avoids-penalty-in-telus-ad-blocking-complaint-but-crtc-flags-access-concerns/",
    tag: "Regulatory" },
  fidium: { headline: "Verizon to acquire fibre operator Fidium in an ~US$8B fibre and spectrum deal",
    source: "Mobile World Live, Daily Edition", date: "Dec 8, 2026", verified: true, url: null, tag: "Competitor / M&A" },
  nhl: { headline: "Rogers' 12-year, C$11B national NHL media rights deal is now in its first season (2026–27)",
    source: "WWC One Media", date: "Dec 5, 2026", verified: true,
    url: "https://wwconemedia.com/rogers-escapes-crtc-penalty-in-telus-advertising-dispute-but-canada-could-rewrite-the-rules/",
    tag: "Sports & Media" }
};
const sample = (headline, source, tag) => ({ headline, source, date: "Dec 2026", verified: false, url: null, tag });

EBI.BRIEFS = {
/* ------------------------------------------------------------------ CEO */
ceo: {
  readTime: "4 min",
  greeting: "Postpaid momentum is ahead of plan; Western Internet churn is the one thing that needs your attention today.",
  stories: [
    { id: "ceo-1", big: true, priority: "growth", confidence: "Medium", isNew: true,
      title: "Postpaid phone net adds 9% ahead of plan — but Western Internet churn has risen three weeks running",
      summary: "Wireless is carrying the quarter. Internet churn in Calgary and Edmonton is up 9 bps week-over-week and is now 0.11 pts above plan.",
      chart: { type: "line", unit: "%", label: "Western Canada Internet churn (weekly, %)", labels: ["Oct 26","Nov 2","Nov 9","Nov 16","Nov 23","Nov 30","Dec 7"], values: [1.04,1.06,1.05,1.08,1.10,1.12,1.21], target: 1.10 },
      whatChanged: "Postpaid phone net adds reached 18.4K week-to-date (plan 16.9K), led by Ontario and Quebec digital sales. Western Canada Internet churn rose to 1.21% weekly (+9 bps WoW), the third consecutive increase.",
      whyItMatters: "Western cable is the converged-bundle growth engine. At the current run-rate, Q4 Internet net adds land ~4K below plan, putting the bundle attach target at risk.",
      drivers: [
        { text: "Competitor fibre promotions in Calgary and Edmonton", evidence: "Outside-in agent detected 3 new offers Dec 1–6 (public pricing pages)" },
        { text: "Billing-question care contacts up 11% after the Nov price change", evidence: "Care contacts · CRM gold table · D-1" },
        { text: "Move-related disconnects up 6% — seasonal, within normal range", evidence: "Subscriber daily · 3-year seasonality baseline" }
      ],
      unknowns: "The share of churn going to fibre competitors vs. moves is not yet established — port-out and disconnect-reason data lands Thursday.",
      nextQuestion: "Which Western markets are driving the Internet churn increase, and how much went to competitors?",
      sources: ["Subscriber daily (Databricks gold) · D-1", "Care contacts (CRM) · D-1", "Outside-in Research Agent · competitor offers"],
      owner: "Bret Leech, President Residential" },
    { id: "ceo-2", priority: "media", confidence: "High", isNew: true,
      title: "CRTC ruling clears Rogers on the Telus complaint; Sportsnet NHL audiences up 7% YoY",
      summary: "The regulatory outcome is favourable but carries a proposed condition on radio ad access. National NHL broadcast reach is tracking above the first-season plan.",
      chart: { type: "bar", unit: "M", label: "Avg. national NHL audience (M, weekly)", labels: ["W1","W2","W3","W4","W5","W6","W7","W8"], values: [1.42,1.38,1.51,1.47,1.55,1.60,1.58,1.64], target: 1.50 },
      whatChanged: "Public: on Dec 4 the CRTC dismissed Telus' undue-preference complaint but proposed requiring commercially reasonable access to Rogers radio ad inventory. Internal: average national NHL audience is 1.64M, +7% YoY.",
      whyItMatters: "Protects category exclusivity on national NHL broadcasts, a key lever for monetising the 12-year rights deal. The radio condition is a modest revenue-mix risk to track.",
      drivers: [
        { text: "Strong Canadian-team match-ups in the national window", evidence: "Sportsnet ratings feed · weekly" },
        { text: "Streaming reach up 18% on Sportsnet+", evidence: "Digital media analytics · D-1" }
      ],
      unknowns: "The final wording and timing of the radio-access condition are not yet known.",
      nextQuestion: "What share of Rogers Sports & Media radio revenue comes from telecom-category advertisers?",
      sources: ["CRTC decision (public, Dec 4 2026)", "Sportsnet audience data · weekly", "Ad sales system · MTD"],
      owner: "Colette Watson, President Rogers Sports & Media" },
    { id: "ceo-3", priority: "capital", confidence: "High", isNew: false,
      title: "December adjusted EBITDA tracking 101% of plan; free cash flow on path",
      summary: "No material change from last week. The only movement is $38M of capex timing that moves into Q1.",
      chart: { type: "bar", unit: "%", label: "Adj. EBITDA vs plan, MTD (%)", labels: ["Wireless","Cable","Media","Total"], values: [102.1,99.6,103.8,101.0], target: 100 },
      whatChanged: "Adj. EBITDA is 101.0% of plan MTD. Capex is $38M below plan on timing (fibre build permits).",
      whyItMatters: "Supports the deleveraging path. Nothing here requires a decision today.",
      drivers: [{ text: "Wireless service revenue mix and lower device subsidy in week 1", evidence: "Finance ERP · daily flash" }],
      unknowns: "Final December device volumes depend on the last two weeks of holiday trading.",
      nextQuestion: "What does the Q4 free cash flow landing look like if holiday device volumes run 10% hot?",
      sources: ["Finance daily flash · D-1", "Capex tracker · weekly"], owner: "Glenn Brandt, CFO" }
  ],
  takeaways: [
    "Wireless is ahead: 18.4K postpaid phone net adds WTD vs 16.9K plan.",
    "Watch item: Western Internet churn at 1.21%, above plan for the 2nd week.",
    "Regulatory: CRTC ruling favourable; radio ad-access condition proposed.",
    "Quiet day on finance: EBITDA on plan, capex timing only."
  ],
  kpis: [
    { id: "k1", name: "Postpaid phone net adds (WTD)", value: "18.4K", delta: "+9% vs plan", dir: "up", good: true, status: "on", spark: [12,14,13,15,16,17,18.4] },
    { id: "k2", name: "Mobile phone churn (MTD)", value: "0.98%", delta: "-3 bps MoM", dir: "down", good: true, status: "on", spark: [1.05,1.03,1.02,1.01,1.0,0.99,0.98] },
    { id: "k3", name: "Internet net adds (WTD)", value: "3.1K", delta: "-18% vs plan", dir: "down", good: false, status: "off", spark: [4.2,4.0,3.9,3.6,3.5,3.3,3.1] },
    { id: "k4", name: "Blended mobile ARPU", value: "$57.80", delta: "+0.4% YoY", dir: "up", good: true, status: "on", spark: [57.2,57.3,57.4,57.5,57.6,57.7,57.8] },
    { id: "k5", name: "Adj. EBITDA vs plan (MTD)", value: "101.0%", delta: "+0.3 pts WoW", dir: "up", good: true, status: "on", spark: [99.8,100.1,100.4,100.6,100.7,100.9,101] },
    { id: "k6", name: "Relationship NPS", value: "38", delta: "-2 pts MoM", dir: "down", good: false, status: "watch", spark: [41,41,40,40,39,39,38] },
    { id: "k7", name: "Network availability", value: "99.97%", delta: "flat", dir: "flat", good: true, status: "on", spark: [99.97,99.96,99.97,99.98,99.97,99.97,99.97] }
  ],
  news: [
    { ...NEWS.crtc, why: "Protects NHL category exclusivity; proposed radio ad-access condition to track." },
    { ...NEWS.fidium, why: "US fibre consolidation continues; a valuation and strategy reference point for converged Canadian players." },
    { ...sample("Competitor launches 3 Gbps fibre holiday promotion in Calgary and Edmonton", "Competitor pricing page", "Competitor"), why: "A likely driver of the Western Internet churn increase in today's lead story." }
  ],
  decisions: [
    { text: "Approve a targeted retention offer for at-risk Calgary/Edmonton Internet customers", owner: "President, Residential", due: "This week" },
    { text: "Confirm Rogers' response position on the CRTC radio-access consultation", owner: "Chief Legal Officer", due: "Dec 18" }
  ],
  calendar: [
    { time: "8:30", title: "ELT weekly operating review", prep: "Lead with Western churn; ask Residential for a retention plan." },
    { time: "11:00", title: "Audit Committee pre-read review", prep: "EBITDA on plan; capex timing $38M into Q1." },
    { time: "15:00", title: "MLSE leadership sync", prep: "NHL audience +7% YoY; Sportsnet+ streaming +18%." }
  ],
  questions: ["Which Western markets are driving Internet churn?", "How are we tracking to Q4 postpaid guidance?", "What did the CRTC actually propose on radio?", "Summarize my brief in 3 bullets for the ELT"]
},

/* ------------------------------------------------------------------ CFO */
cfo: {
  readTime: "4 min",
  greeting: "December is tracking slightly ahead on EBITDA; device subsidy cost is the variance worth a look.",
  stories: [
    { id: "cfo-1", big: true, priority: "capital", confidence: "High", isNew: true,
      title: "Adj. EBITDA 1.0% ahead of plan MTD, but cost per gross add is up 6% on holiday device promotions",
      summary: "Service revenue is carrying the month. Device subsidy intensity is rising faster than plan and will compress Q4 wireless margin by ~20 bps if it continues.",
      chart: { type: "line", unit: "$", label: "Cost per gross add (weekly, $)", labels: ["Oct 26","Nov 2","Nov 9","Nov 16","Nov 23","Nov 30","Dec 7"], values: [412,415,418,421,436,447,452], target: 425 },
      whatChanged: "Cost per gross add rose to $452 (plan $425), driven by the flagship-device holiday offer. Adj. EBITDA is $6.1M above plan MTD on stronger wireless service revenue.",
      whyItMatters: "A sustained subsidy run-rate would take ~$14M from Q4 EBITDA, offsetting most of the current favourability.",
      drivers: [
        { text: "Flagship device promo mix up to 41% of gross adds (plan 33%)", evidence: "Sales & device ledger · D-1" },
        { text: "Black Friday volume shifted into the first week of December", evidence: "Daily gross adds vs 3-year seasonality" }
      ],
      unknowns: "Whether the promo mix normalises after Dec 15 is not yet established; competitor responses are still landing.",
      nextQuestion: "What is the Q4 EBITDA impact if the promo mix stays at 41% through Dec 31?",
      sources: ["Finance daily flash · D-1", "Device ledger · D-1", "Sales channel mart · D-1"], owner: "VP FP&A" },
    { id: "cfo-2", priority: "capital", confidence: "High", isNew: true,
      title: "Capex $38M below plan on timing; fibre permits slipping into Q1",
      summary: "Timing, not savings: 11 municipal permits are delayed. Q4 capital intensity lands ~0.3 pts below plan.",
      chart: { type: "bar", unit: "$M", label: "Capex vs plan by program, QTD ($M)", labels: ["Fibre","5G","IT","Media","Other"], values: [-29,-6,4,-3,-4], target: 0 },
      whatChanged: "Fibre build capex is $29M under plan; 5G is $6M under on equipment delivery dates.",
      whyItMatters: "Improves Q4 free cash flow optics, but the spend moves into Q1 rather than going away.",
      drivers: [{ text: "11 municipal permits delayed in York Region and Surrey", evidence: "Capex tracker · project milestones" }],
      unknowns: "Whether permit timing affects Q1 homes-passed targets.",
      nextQuestion: "Which Q1 homes-passed milestones depend on the delayed permits?",
      sources: ["Capex tracker · weekly", "Project milestone system"], owner: "VP Capital Planning" },
    { id: "cfo-3", priority: "capital", confidence: "Medium", isNew: false,
      title: "Bad-debt expense stable; consumer credit indicators steady",
      summary: "No material change. Included because you track it on your watchlist.",
      chart: { type: "line", unit: "%", label: "Bad debt as % of revenue", labels: ["Jun","Jul","Aug","Sep","Oct","Nov"], values: [1.21,1.20,1.22,1.21,1.20,1.21], target: 1.25 },
      whatChanged: "Bad debt is 1.21% of revenue, flat MoM.",
      whyItMatters: "Holiday device financing growth has not yet raised credit risk.",
      drivers: [{ text: "Stable early-delinquency roll rates", evidence: "Collections mart · monthly" }],
      unknowns: "January delinquency typically lags holiday sales by 45–60 days.",
      nextQuestion: "How do early delinquency rates on holiday device financing compare with last year?",
      sources: ["Collections mart · monthly"], owner: "Controller" }
  ],
  takeaways: [
    "EBITDA +$6.1M vs plan MTD on wireless service revenue.",
    "Watch: cost per gross add $452 vs $425 plan; promo mix at 41%.",
    "Capex $38M under plan on timing (permits), not savings.",
    "Credit quality steady; nothing new on bad debt."
  ],
  kpis: [
    { id: "f1", name: "Revenue vs plan (MTD)", value: "100.6%", delta: "+0.2 pts WoW", dir: "up", good: true, status: "on", spark: [99.9,100.1,100.2,100.3,100.4,100.5,100.6] },
    { id: "f2", name: "Adj. EBITDA margin", value: "46.8%", delta: "+0.3 pts YoY", dir: "up", good: true, status: "on", spark: [46.2,46.4,46.5,46.6,46.6,46.7,46.8] },
    { id: "f3", name: "Cost per gross add", value: "$452", delta: "+6% vs plan", dir: "up", good: false, status: "off", spark: [412,415,418,421,436,447,452] },
    { id: "f4", name: "Capex vs plan (QTD)", value: "-$38M", delta: "timing", dir: "down", good: true, status: "watch", spark: [-5,-9,-14,-20,-27,-33,-38] },
    { id: "f5", name: "Free cash flow (YTD) vs plan", value: "102%", delta: "+1 pt MoM", dir: "up", good: true, status: "on", spark: [98,99,100,100,101,101,102] },
    { id: "f6", name: "Debt leverage ratio", value: "3.6x", delta: "-0.1x QoQ", dir: "down", good: true, status: "on", spark: [3.9,3.85,3.8,3.75,3.7,3.65,3.6] },
    { id: "f7", name: "Bad debt % revenue", value: "1.21%", delta: "flat", dir: "flat", good: true, status: "on", spark: [1.21,1.20,1.22,1.21,1.20,1.21,1.21] }
  ],
  news: [
    { ...NEWS.fidium, why: "A fresh fibre-asset valuation comparable for capital-markets discussions." },
    { ...sample("Bank of Canada holds its policy rate; signals data-dependent path into 2027", "Bank of Canada", "Macro"), why: "Affects refinancing assumptions in the 2027 treasury plan." },
    { ...NEWS.crtc, why: "Low financial impact; radio ad-access condition is a minor revenue-mix consideration." }
  ],
  decisions: [
    { text: "Decide whether to cap the flagship device promotion after Dec 15", owner: "CFO + President, Wireless", due: "Dec 11" },
    { text: "Approve the Q1 capex re-phasing for delayed fibre permits", owner: "VP Capital Planning", due: "Dec 16" }
  ],
  calendar: [
    { time: "9:00", title: "FP&A December flash review", prep: "Ask for a promo-mix sensitivity at 33/37/41%." },
    { time: "13:00", title: "Rating agency check-in", prep: "Leverage 3.6x, down 0.1x QoQ; capex timing only." },
    { time: "16:00", title: "Investor Relations prep", prep: "Q4 messaging: wireless momentum, disciplined capital." }
  ],
  questions: ["What is the Q4 EBITDA impact of the device promo?", "Show capex variance by program", "How is leverage trending?", "Summarize my brief in 3 bullets"]
},

/* ------------------------------------------------------------------ COO */
coo: {
  readTime: "4 min",
  greeting: "First-time-right installs slipped in the West; technician capacity is tight heading into the holiday peak.",
  stories: [
    { id: "coo-1", big: true, priority: "cx", confidence: "Medium", isNew: true,
      title: "First-time-right installs fell to 86% in Western Canada; technician capacity 7% short for the holiday peak",
      summary: "Repeat visits are rising where new-hire technicians are concentrated. Without action, the install backlog grows ~2,300 orders by Dec 20.",
      chart: { type: "line", unit: "%", label: "First-time-right installs, West (weekly %)", labels: ["Oct 26","Nov 2","Nov 9","Nov 16","Nov 23","Nov 30","Dec 7"], values: [90.5,90.1,89.8,89.0,88.1,87.2,86.0], target: 90 },
      whatChanged: "FTR installs in Western Canada dropped to 86.0% (target 90%). Repeat truck rolls within 7 days rose 14% WoW.",
      whyItMatters: "Every repeat visit costs ~$140 and depresses new-customer NPS. It also links directly to the CEO's Western churn watch item.",
      drivers: [
        { text: "38% of Western installs done by technicians with <90 days tenure", evidence: "Workforce management · D-1" },
        { text: "Gateway provisioning failures up 2.1x after firmware 7.4", evidence: "Gateway anomaly detection platform · D-1" }
      ],
      unknowns: "How much of the FTR decline is firmware vs. technician skill is not yet established; a split test is running this week.",
      nextQuestion: "If we roll back firmware 7.4 in the West, how much of the FTR gap closes?",
      sources: ["Field service management · D-1", "Workforce management · D-1", "Gateway anomaly detection platform"], owner: "SVP Field Operations" },
    { id: "coo-2", priority: "cx", confidence: "High", isNew: true,
      title: "Care calls per 100 subscribers down 4% as digital self-serve containment improves",
      summary: "Billing and plan-change journeys are moving to the app. Average handle time is flat.",
      chart: { type: "bar", unit: "", label: "Care calls per 100 subs (monthly)", labels: ["Jul","Aug","Sep","Oct","Nov","Dec MTD"], values: [8.9,8.8,8.6,8.5,8.3,8.0], target: 8.4 },
      whatChanged: "Calls per 100 subs fell to 8.0 MTD (target 8.4). Self-serve containment rose to 61%.",
      whyItMatters: "This is worth ~$2.4M a quarter in care cost at the current run-rate and creates room for holiday peak volume.",
      drivers: [{ text: "New in-app plan-change flow launched Nov 18", evidence: "Digital analytics · D-1" }],
      unknowns: "Whether billing-question calls (up 11% in the West) offset the gain in December.",
      nextQuestion: "Which call reasons are growing fastest this week?",
      sources: ["Contact centre platform · D-1", "Digital analytics · D-1"], owner: "SVP Customer Care" },
    { id: "coo-3", priority: "capital", confidence: "High", isNew: false,
      title: "Procurement savings at 104% of the annual target",
      summary: "No material change; on your watchlist.",
      chart: { type: "bar", unit: "%", label: "Savings vs annual target (%)", labels: ["Q1","Q2","Q3","Q4 TD"], values: [24,51,79,104], target: 100 },
      whatChanged: "Cumulative savings are at 104% of target.", whyItMatters: "Supports the operating cost envelope for 2027 planning.",
      drivers: [{ text: "Network equipment renegotiation closed in Q3", evidence: "Procurement ledger" }],
      unknowns: "None material.", nextQuestion: "What is in the 2027 savings pipeline?",
      sources: ["Procurement ledger · monthly"], owner: "SVP Procurement" }
  ],
  takeaways: [
    "Western FTR installs at 86% vs 90% target; repeat rolls +14% WoW.",
    "Firmware 7.4 linked to gateway provisioning failures (2.1x).",
    "Care calls per 100 subs at 8.0, better than target.",
    "Procurement savings already at 104% of the annual target."
  ],
  kpis: [
    { id: "o1", name: "First-time-right installs (West)", value: "86.0%", delta: "-1.2 pts WoW", dir: "down", good: false, status: "off", spark: [90.5,90.1,89.8,89,88.1,87.2,86] },
    { id: "o2", name: "Repeat truck rolls (7-day)", value: "6.4%", delta: "+14% WoW", dir: "up", good: false, status: "off", spark: [5.1,5.2,5.3,5.5,5.6,5.9,6.4] },
    { id: "o3", name: "Care calls / 100 subs", value: "8.0", delta: "-4% MoM", dir: "down", good: true, status: "on", spark: [8.9,8.8,8.6,8.5,8.3,8.1,8.0] },
    { id: "o4", name: "Avg. handle time", value: "7:42", delta: "flat", dir: "flat", good: true, status: "on", spark: [7.5,7.6,7.7,7.7,7.7,7.7,7.7] },
    { id: "o5", name: "Order-to-activate (days)", value: "3.4", delta: "+0.3 WoW", dir: "up", good: false, status: "watch", spark: [3.0,3.0,3.1,3.1,3.2,3.1,3.4] },
    { id: "o6", name: "Technician capacity vs demand", value: "-7%", delta: "peak Dec 14–23", dir: "down", good: false, status: "off", spark: [1,0,-1,-2,-4,-5,-7] },
    { id: "o7", name: "Procurement savings vs target", value: "104%", delta: "+3 pts MoM", dir: "up", good: true, status: "on", spark: [79,84,88,92,97,101,104] }
  ],
  news: [
    { ...sample("Environment Canada issues winter storm warnings for Alberta and BC interior this week", "Environment Canada", "Weather / Ops risk"), why: "Expect elevated outage and repair demand in the West during a capacity-short week." },
    { ...sample("Competitor announces same-day self-install for fibre in Western markets", "Competitor newsroom", "Competitor"), why: "Raises the bar on install experience in the markets where FTR is slipping." },
    { ...NEWS.crtc, why: "No direct operational impact." }
  ],
  decisions: [
    { text: "Approve contractor surge capacity (+120 techs) in the West, Dec 12–24", owner: "SVP Field Operations", due: "Dec 9" },
    { text: "Decide on a firmware 7.4 rollback for Western gateways", owner: "CTO + SVP Field Ops", due: "Dec 10" }
  ],
  calendar: [
    { time: "8:00", title: "Daily operations stand-up", prep: "Ask for the firmware vs. tenure split on repeat visits." },
    { time: "10:30", title: "Holiday peak readiness review", prep: "Capacity -7%; contractor surge decision needed." },
    { time: "14:00", title: "Retail ops monthly", prep: "Store conversion steady; no escalation." }
  ],
  questions: ["Why did first-time-right drop in the West?", "What happens if we add 120 contractor techs?", "Which care call reasons are growing?", "Summarize my brief in 3 bullets"]
},

/* ------------------------------------------------------------------ CTO */
cto: {
  readTime: "4 min",
  greeting: "Network availability is solid; GTA fibre cuts are elevated and the gateway firmware issue needs a decision.",
  stories: [
    { id: "cto-1", big: true, priority: "network", confidence: "High", isNew: true,
      title: "GTA fibre cuts up 22% WoW; mean time to isolate a cut is improving to 38 minutes",
      summary: "Construction-season tail activity is driving cuts. Detection is faster, but restoration time is flat, so customer minutes lost are up 9%.",
      chart: { type: "bar", unit: "", label: "Fibre cut incidents, GTA (weekly)", labels: ["Oct 26","Nov 2","Nov 9","Nov 16","Nov 23","Nov 30","Dec 7"], values: [31,29,34,30,33,36,44], target: 32 },
      whatChanged: "44 fibre cut incidents in the GTA last week (4-week average 33). Mean time to isolate fell to 38 min (from 52). Mean time to restore is flat at 4.6 hours.",
      whyItMatters: "Customer minutes lost rose 9% WoW. This is the exact use case scoped for the autonomous-networks Phase 1A fibre-cut agent.",
      drivers: [
        { text: "Third-party excavation: 71% of cuts within 50 m of active permits", evidence: "Municipal permit feed x NOC tickets" },
        { text: "Faster isolation from new OTDR correlation rules", evidence: "NOC ticketing · D-1" }
      ],
      unknowns: "Whether locate-request compliance by contractors has changed is not established; data from Ontario One Call is pending.",
      nextQuestion: "Which contractors and permit zones account for the most cuts in the last 30 days?",
      sources: ["NOC ticketing · D-1", "OTDR / fibre monitoring · real-time", "Municipal permit feed (public)"], owner: "SVP Network Operations" },
    { id: "cto-2", priority: "network", confidence: "Medium", isNew: true,
      title: "Gateway anomaly detection flags 1,240 at-risk gateways after firmware 7.4",
      summary: "Detected by the production gateway anomaly detection platform. Provisioning failures are concentrated in Western Canada.",
      chart: { type: "line", unit: "", label: "Gateways flagged at-risk (daily)", labels: ["Dec 1","Dec 2","Dec 3","Dec 4","Dec 5","Dec 6","Dec 7"], values: [310,380,520,690,880,1050,1240], target: 400 },
      whatChanged: "At-risk gateways rose from 310 to 1,240 in 7 days, aligned with the firmware 7.4 rollout waves.",
      whyItMatters: "Drives repeat truck rolls (COO watch item) and Internet churn risk in the West (CEO lead story).",
      drivers: [{ text: "Firmware 7.4 waves 2–3 in Alberta and BC", evidence: "Device management · rollout log" }],
      unknowns: "Root cause inside the firmware is not confirmed; vendor analysis is due Dec 10.",
      nextQuestion: "What is the customer impact if we pause wave 4 of firmware 7.4?",
      sources: ["Gateway anomaly detection platform (Databricks/MLflow)", "Device management · rollout log"], owner: "VP Access Engineering" },
    { id: "cto-3", priority: "network", confidence: "High", isNew: false,
      title: "5G standalone build: 92% of the Q4 site target on air",
      summary: "No material change; on track.",
      chart: { type: "bar", unit: "%", label: "5G SA sites on air vs Q4 target (%)", labels: ["Oct","Nov","Dec TD"], values: [61,84,92], target: 100 },
      whatChanged: "92% of the Q4 5G SA site target is on air.", whyItMatters: "On track for year-end.",
      drivers: [{ text: "Equipment deliveries on schedule", evidence: "Network build tracker" }],
      unknowns: "None material.", nextQuestion: "Which regions are behind on 5G SA?",
      sources: ["Network build tracker · weekly"], owner: "VP Network Planning" }
  ],
  takeaways: [
    "Fibre cuts in GTA: 44 vs 33 four-week average; isolation down to 38 min.",
    "1,240 gateways at-risk after firmware 7.4 — decision on wave 4 needed.",
    "Network availability 99.97%, steady.",
    "5G SA build at 92% of the Q4 target."
  ],
  kpis: [
    { id: "t1", name: "Network availability", value: "99.97%", delta: "flat", dir: "flat", good: true, status: "on", spark: [99.97,99.96,99.97,99.98,99.97,99.97,99.97] },
    { id: "t2", name: "Fibre cut incidents (GTA, wk)", value: "44", delta: "+22% WoW", dir: "up", good: false, status: "off", spark: [31,29,34,30,33,36,44] },
    { id: "t3", name: "Mean time to isolate a cut", value: "38 min", delta: "-27% WoW", dir: "down", good: true, status: "on", spark: [55,54,52,50,49,45,38] },
    { id: "t4", name: "Mean time to restore", value: "4.6 h", delta: "flat", dir: "flat", good: false, status: "watch", spark: [4.7,4.6,4.6,4.7,4.6,4.6,4.6] },
    { id: "t5", name: "At-risk gateways", value: "1,240", delta: "4x in 7 days", dir: "up", good: false, status: "off", spark: [310,380,520,690,880,1050,1240] },
    { id: "t6", name: "5G SA sites vs Q4 target", value: "92%", delta: "+8 pts MoM", dir: "up", good: true, status: "on", spark: [61,68,74,80,84,88,92] },
    { id: "t7", name: "Truck rolls / 1K subs", value: "21.3", delta: "+6% WoW", dir: "up", good: false, status: "watch", spark: [19.8,20,20.1,20.2,20.4,20.6,21.3] }
  ],
  news: [
    { ...NEWS.fidium, why: "Signals continued fibre consolidation; benchmark for fibre build economics." },
    { ...sample("Vendor publishes advisory on gateway firmware memory-leak issue", "Vendor security & support portal", "Vendor"), why: "Possible link to the firmware 7.4 at-risk gateway spike." },
    { ...sample("ISED opens consultation on the next mid-band spectrum release", "Innovation, Science and Economic Development Canada", "Spectrum"), why: "Shapes 2027–2028 spectrum and capacity planning." }
  ],
  decisions: [
    { text: "Pause firmware 7.4 wave 4 until vendor root cause (Dec 10)", owner: "VP Access Engineering", due: "Today" },
    { text: "Approve Phase 0 fibre-cut agent discovery scope with the Microsoft FDE team", owner: "SVP Network Operations", due: "Dec 15" }
  ],
  calendar: [
    { time: "8:15", title: "NOC morning review", prep: "Fibre cuts +22%; ask for a contractor/permit-zone breakdown." },
    { time: "11:30", title: "Firmware 7.4 go/no-go", prep: "1,240 at-risk gateways; recommend a wave 4 pause." },
    { time: "15:30", title: "Autonomous networks steering", prep: "Use this week's cuts as the Phase 1A baseline." }
  ],
  questions: ["Where are fibre cuts concentrated?", "What happens if we pause firmware wave 4?", "How is MTTR trending?", "Summarize my brief in 3 bullets"]
},

/* ------------------------------------------------------------------ CIO */
cio: {
  readTime: "3 min",
  greeting: "Digital containment hit a new high; a billing release caused autopay failures that are now fixed.",
  stories: [
    { id: "cio-1", big: true, priority: "cx", confidence: "High", isNew: true,
      title: "Billing release R26.12 caused 3,200 failed autopay transactions; fix deployed, 92% re-processed",
      summary: "Customer impact was contained in 14 hours. 260 customers still need a manual credit, and care has a script.",
      chart: { type: "line", unit: "", label: "Failed autopay transactions (hourly, Dec 7)", labels: ["02:00","04:00","06:00","08:00","10:00","12:00","14:00","16:00"], values: [40,620,1100,890,410,120,20,5], target: 50 },
      whatChanged: "A schema change in R26.12 broke token refresh for one card network. The hotfix went live at 16:05. 2,940 of 3,200 transactions have been re-processed.",
      whyItMatters: "Failed autopay drives billing calls (up 11% in the West) and late-fee complaints. It is a trust issue, not a revenue one.",
      drivers: [{ text: "Missing regression test for card-network token refresh", evidence: "Release pipeline · test coverage report" }],
      unknowns: "Whether any affected customers were charged late fees is being verified.",
      nextQuestion: "How many affected customers contacted care, and have late fees been reversed?",
      sources: ["Billing platform logs · D-1", "Release pipeline (Azure DevOps)", "Care contacts · D-1"], owner: "VP Enterprise Apps" },
    { id: "cio-2", priority: "cx", confidence: "High", isNew: true,
      title: "Digital self-serve containment reaches 61%, a new high",
      summary: "Driven by the in-app plan-change flow. The app store rating is up to 4.6.",
      chart: { type: "bar", unit: "%", label: "Self-serve containment (%)", labels: ["Jul","Aug","Sep","Oct","Nov","Dec TD"], values: [54,55,56,57,59,61], target: 58 },
      whatChanged: "Containment rose to 61% (target 58%).", whyItMatters: "Reduces care cost and supports holiday peak capacity.",
      drivers: [{ text: "In-app plan change launched Nov 18", evidence: "Digital analytics" }],
      unknowns: "None material.", nextQuestion: "Which journeys still have the highest digital drop-off?",
      sources: ["Digital analytics · D-1"], owner: "VP Digital Platforms" },
    { id: "cio-3", priority: "people", confidence: "Medium", isNew: false,
      title: "Microsoft 365 Copilot active use at 58% of licensed employees",
      summary: "Steady. Care and finance teams lead adoption.",
      chart: { type: "bar", unit: "%", label: "Copilot weekly active use (%)", labels: ["Aug","Sep","Oct","Nov","Dec TD"], values: [31,39,47,55,58], target: 60 },
      whatChanged: "Weekly active use is 58% (target 60% by Dec 31).", whyItMatters: "On track for the AI productivity goal.",
      drivers: [{ text: "Role-based prompt galleries in care and finance", evidence: "Copilot usage analytics" }],
      unknowns: "None material.", nextQuestion: "Which departments are below 40% adoption?",
      sources: ["Microsoft 365 usage analytics"], owner: "VP Data & AI" }
  ],
  takeaways: [
    "Autopay incident: 3,200 failures, 92% re-processed, 260 need credits.",
    "Self-serve containment 61%, a new high.",
    "P1 incidents: 1 this week (the billing release).",
    "Copilot active use 58%; target 60% by year-end."
  ],
  kpis: [
    { id: "c1", name: "Self-serve containment", value: "61%", delta: "+2 pts MoM", dir: "up", good: true, status: "on", spark: [54,55,56,57,58,59,61] },
    { id: "c2", name: "Digital sales mix", value: "34%", delta: "+3 pts YoY", dir: "up", good: true, status: "on", spark: [30,31,31,32,33,33,34] },
    { id: "c3", name: "P1 incidents (wk)", value: "1", delta: "billing release", dir: "flat", good: false, status: "watch", spark: [0,1,0,0,2,0,1] },
    { id: "c4", name: "Critical app availability", value: "99.92%", delta: "-0.05 pts", dir: "down", good: false, status: "watch", spark: [99.97,99.97,99.96,99.98,99.97,99.97,99.92] },
    { id: "c5", name: "Cloud spend vs budget", value: "97%", delta: "-1 pt MoM", dir: "down", good: true, status: "on", spark: [101,100,99,99,98,98,97] },
    { id: "c6", name: "App store rating", value: "4.6", delta: "+0.1", dir: "up", good: true, status: "on", spark: [4.4,4.4,4.5,4.5,4.5,4.5,4.6] },
    { id: "c7", name: "Copilot weekly active use", value: "58%", delta: "+3 pts MoM", dir: "up", good: true, status: "on", spark: [31,39,47,50,55,57,58] }
  ],
  news: [
    { ...sample("Major cloud provider reports regional latency incident affecting Canadian workloads", "Cloud provider status page", "Platform"), why: "No Rogers impact detected; included because it touches your critical-app dependencies." },
    { ...sample("Canadian banks expand open-banking pilots ahead of the 2027 framework", "Industry press", "Digital / Payments"), why: "Relevant to autopay and digital payment roadmap." },
    { ...NEWS.fidium, why: "Competitor consolidation can bring billing and IT integration work." }
  ],
  decisions: [
    { text: "Approve the mandatory regression test gate for billing token flows", owner: "VP Enterprise Apps", due: "Dec 11" },
    { text: "Confirm the proactive credit and apology message to the 260 customers", owner: "CIO + SVP Customer Care", due: "Today" }
  ],
  calendar: [
    { time: "9:00", title: "Incident post-mortem: R26.12", prep: "Focus on the test gap, not blame." },
    { time: "13:30", title: "Digital roadmap review", prep: "Containment 61%; next is the moves journey." },
    { time: "16:00", title: "Copilot adoption council", prep: "58% active; target the departments under 40%." }
  ],
  questions: ["What happened with the autopay failures?", "Which digital journeys have the most drop-off?", "Which departments are behind on Copilot adoption?", "Summarize my brief in 3 bullets"]
},

/* ------------------------------------------------------------------ CISO */
ciso: {
  readTime: "3 min",
  greeting: "SIM-swap fraud attempts spiked and controls held; patch compliance is the gap to close.",
  stories: [
    { id: "ciso-1", big: true, priority: "people", confidence: "High", isNew: true,
      title: "SIM-swap fraud attempts up 34% WoW; controls blocked 97%",
      summary: "A coordinated campaign targeted high-value accounts through retail and phone channels. 41 attempts got through; all were reversed within 2 hours.",
      chart: { type: "bar", unit: "", label: "SIM-swap attempts (daily)", labels: ["Dec 1","Dec 2","Dec 3","Dec 4","Dec 5","Dec 6","Dec 7"], values: [180,175,210,260,290,310,355], target: 220 },
      whatChanged: "1,580 attempts last week (up 34%). The block rate held at 97%. 41 successful swaps were reversed with a median 1h 52m to restore.",
      whyItMatters: "SIM-swap is the leading driver of account-takeover complaints and regulator attention. Holiday staffing increases social-engineering risk at retail.",
      drivers: [
        { text: "63% of attempts used retail channel with synthetic ID documents", evidence: "Fraud platform · D-1" },
        { text: "Leaked credentials from a third-party breach match 22% of targeted accounts", evidence: "Threat intel feed" }
      ],
      unknowns: "Whether the campaign is linked to the third-party breach is not yet confirmed.",
      nextQuestion: "Which retail locations saw the most successful SIM-swap attempts?",
      sources: ["Fraud platform · D-1", "Security operations (SIEM) · real-time", "Threat intelligence feed"], owner: "VP Fraud Prevention" },
    { id: "ciso-2", priority: "people", confidence: "High", isNew: true,
      title: "Critical vulnerability patch compliance at 92% vs 95% target",
      summary: "The gap is concentrated in 140 legacy OSS servers awaiting maintenance windows.",
      chart: { type: "line", unit: "%", label: "Critical patch compliance (%)", labels: ["Nov 2","Nov 9","Nov 16","Nov 23","Nov 30","Dec 7"], values: [95.5,95.1,94.6,93.8,92.9,92.0], target: 95 },
      whatChanged: "Compliance fell to 92.0%. 140 legacy OSS servers are outside the 14-day SLA.",
      whyItMatters: "Network OSS is critical infrastructure. This is an audit finding risk at the next review.",
      drivers: [{ text: "Change freeze for holiday peak blocks maintenance windows", evidence: "Change management calendar" }],
      unknowns: "Exploitability in Rogers' configuration is being assessed.",
      nextQuestion: "Which unpatched OSS servers are internet-exposed?",
      sources: ["Vulnerability management · D-1", "CMDB"], owner: "VP Security Operations" },
    { id: "ciso-3", priority: "people", confidence: "Medium", isNew: false,
      title: "Phishing simulation click rate steady at 3.1%",
      summary: "No material change.",
      chart: { type: "bar", unit: "%", label: "Phish click rate (%)", labels: ["Jul","Aug","Sep","Oct","Nov"], values: [4.2,3.8,3.4,3.2,3.1], target: 3.5 },
      whatChanged: "3.1% click rate.", whyItMatters: "Holiday bonus-themed lures are expected in December.",
      drivers: [{ text: "Monthly simulations and just-in-time training", evidence: "Awareness platform" }],
      unknowns: "None material.", nextQuestion: "Which teams have the highest click rates?",
      sources: ["Security awareness platform"], owner: "Director GRC" }
  ],
  takeaways: [
    "SIM-swap attempts +34% WoW; 97% blocked; 41 reversed in under 2h.",
    "Patch compliance 92% vs 95%; 140 legacy OSS servers behind.",
    "Mean time to detect 11 min; steady.",
    "Expect holiday-themed phishing; click rate 3.1%."
  ],
  kpis: [
    { id: "s1", name: "SIM-swap block rate", value: "97.4%", delta: "-0.3 pts WoW", dir: "down", good: true, status: "on", spark: [97.9,97.8,97.8,97.6,97.7,97.5,97.4] },
    { id: "s2", name: "SIM-swap attempts (wk)", value: "1,580", delta: "+34% WoW", dir: "up", good: false, status: "off", spark: [1100,1150,1180,1120,1240,1180,1580] },
    { id: "s3", name: "Mean time to detect", value: "11 min", delta: "flat", dir: "flat", good: true, status: "on", spark: [12,12,11,11,11,11,11] },
    { id: "s4", name: "Mean time to respond", value: "48 min", delta: "-6% WoW", dir: "down", good: true, status: "on", spark: [58,55,54,52,51,51,48] },
    { id: "s5", name: "Critical patch compliance", value: "92.0%", delta: "-0.9 pts WoW", dir: "down", good: false, status: "off", spark: [95.5,95.1,94.6,93.8,92.9,92.4,92] },
    { id: "s6", name: "Phish click rate", value: "3.1%", delta: "-0.1 pts", dir: "down", good: true, status: "on", spark: [4.2,3.8,3.4,3.3,3.2,3.1,3.1] },
    { id: "s7", name: "Open third-party risk findings", value: "23", delta: "+4 WoW", dir: "up", good: false, status: "watch", spark: [17,18,18,19,19,19,23] }
  ],
  news: [
    { ...sample("Canadian Centre for Cyber Security warns of SIM-swap campaigns targeting telecom retail channels", "Canadian Centre for Cyber Security", "Threat advisory"), why: "Matches the pattern in your lead story." },
    { ...sample("Third-party data broker discloses breach of Canadian consumer records", "Breach disclosure", "Third-party risk"), why: "22% of targeted accounts match leaked credentials." },
    { ...sample("Federal critical-cyber-systems legislation advances at committee", "Parliament of Canada", "Regulatory"), why: "Would formalise incident-reporting timelines for telecom operators." }
  ],
  decisions: [
    { text: "Require step-up verification for all retail SIM changes through Dec 31", owner: "VP Fraud Prevention + SVP Retail", due: "Today" },
    { text: "Approve emergency maintenance windows for 140 OSS servers during the change freeze", owner: "CISO + CTO", due: "Dec 10" }
  ],
  calendar: [
    { time: "8:30", title: "Security operations daily", prep: "SIM-swap campaign: confirm the third-party breach link." },
    { time: "12:00", title: "Retail fraud working session", prep: "Push step-up verification at the top 10 stores." },
    { time: "15:00", title: "Audit pre-brief", prep: "Patch compliance 92%; show the remediation plan." }
  ],
  questions: ["Which stores had the most SIM-swap attempts?", "Which unpatched servers are internet-exposed?", "Is the SIM-swap campaign linked to the breach?", "Summarize my brief in 3 bullets"]
},

/* ------------------------------------------------------------------ CHRO */
chro: {
  readTime: "3 min",
  greeting: "Frontline attrition in Western care is the priority; holiday coverage is otherwise on plan.",
  stories: [
    { id: "chro-1", big: true, priority: "people", confidence: "Medium", isNew: true,
      title: "Western contact-centre attrition rose to 31% annualised; Q1 hiring plan at risk",
      summary: "Attrition is highest in the first 120 days. It feeds directly into longer handle times and the Western service issues on the COO and CEO briefs.",
      chart: { type: "line", unit: "%", label: "Annualised voluntary attrition, Western care (%)", labels: ["Jun","Jul","Aug","Sep","Oct","Nov"], values: [24,25,26,27,29,31], target: 25 },
      whatChanged: "Annualised voluntary attrition in Western care centres reached 31% (target 25%). 58% of leavers had less than 120 days of tenure.",
      whyItMatters: "Each early leaver costs ~$9K in hiring and training. At this rate, Q1 hiring needs rise by 140 roles.",
      drivers: [
        { text: "Exit surveys cite schedule flexibility (41%) and pay competitiveness (27%)", evidence: "HRIS exit survey · monthly" },
        { text: "Local competitor contact centres opened 2 sites in Calgary", evidence: "Outside-in agent · job postings" }
      ],
      unknowns: "Pay competitiveness vs local market has not been benchmarked since Q2.",
      nextQuestion: "What would a schedule-flexibility pilot cost versus current attrition cost?",
      sources: ["HRIS · monthly", "Exit survey platform", "Outside-in Research Agent · job market"], owner: "VP HR Business Partners" },
    { id: "chro-2", priority: "people", confidence: "High", isNew: true,
      title: "Holiday staffing coverage at 98% of plan; overtime rising in field operations",
      summary: "Coverage is fine overall. Field overtime is 14% of hours, which is a wellbeing and safety risk.",
      chart: { type: "bar", unit: "%", label: "Overtime % of hours by function", labels: ["Care","Retail","Field","Network","Corp"], values: [6,8,14,9,3], target: 10 },
      whatChanged: "Field overtime reached 14% (threshold 10%).", whyItMatters: "Fatigue increases safety incidents in winter field work.",
      drivers: [{ text: "Technician capacity is 7% short (COO brief)", evidence: "Workforce management" }],
      unknowns: "Contractor surge approval (COO decision) would reduce this.",
      nextQuestion: "Which field teams are above 20% overtime?",
      sources: ["Time & attendance · weekly"], owner: "Director Health & Safety" },
    { id: "chro-3", priority: "people", confidence: "High", isNew: false,
      title: "AI skilling: 7,400 employees completed Copilot fundamentals",
      summary: "On track for the year-end goal.",
      chart: { type: "bar", unit: "K", label: "Employees completed (K)", labels: ["Sep","Oct","Nov","Dec TD"], values: [2.1,4.0,6.3,7.4], target: 8 },
      whatChanged: "7,400 completions (goal 8,000 by Dec 31).", whyItMatters: "Supports adoption and productivity goals.",
      drivers: [{ text: "Manager-led learning sprints", evidence: "Learning platform" }],
      unknowns: "None material.", nextQuestion: "Which business units are behind on AI skilling?",
      sources: ["Learning platform · weekly"], owner: "VP Talent" }
  ],
  takeaways: [
    "Western care attrition 31% vs 25% target; 58% leave within 120 days.",
    "Field overtime 14% — safety and wellbeing watch item.",
    "Holiday coverage 98% of plan.",
    "AI skilling at 7,400 of 8,000 goal."
  ],
  kpis: [
    { id: "h1", name: "Voluntary attrition (company)", value: "11.8%", delta: "+0.4 pts QoQ", dir: "up", good: false, status: "watch", spark: [11.0,11.1,11.2,11.3,11.5,11.6,11.8] },
    { id: "h2", name: "Western care attrition", value: "31%", delta: "+2 pts MoM", dir: "up", good: false, status: "off", spark: [24,25,26,27,28,29,31] },
    { id: "h3", name: "Time to fill (frontline)", value: "34 days", delta: "+3 days", dir: "up", good: false, status: "watch", spark: [29,30,30,31,32,31,34] },
    { id: "h4", name: "Engagement index", value: "74", delta: "flat", dir: "flat", good: true, status: "on", spark: [73,74,74,74,73,74,74] },
    { id: "h5", name: "Field overtime %", value: "14%", delta: "+3 pts MoM", dir: "up", good: false, status: "off", spark: [9,9,10,11,12,13,14] },
    { id: "h6", name: "Recordable safety incidents", value: "0.9", delta: "per 200K hrs", dir: "flat", good: true, status: "on", spark: [1.0,0.9,1.0,0.9,0.9,0.9,0.9] },
    { id: "h7", name: "AI skilling completions", value: "7.4K", delta: "93% of goal", dir: "up", good: true, status: "on", spark: [2.1,3.0,4.0,5.2,6.3,6.9,7.4] }
  ],
  news: [
    { ...sample("Statistics Canada Labour Force Survey: Alberta unemployment ticks down", "Statistics Canada", "Labour market"), why: "A tighter Western labour market increases frontline retention pressure." },
    { ...sample("Competitor opens two customer-care sites in Calgary, hiring 600", "Job postings / local press", "Talent competition"), why: "Direct competition for your Western care talent pool." },
    { ...NEWS.nhl, why: "Sports assets remain a strong employer-brand and recognition lever." }
  ],
  decisions: [
    { text: "Approve a 90-day schedule-flexibility pilot in two Western care centres", owner: "VP HR Business Partners", due: "Dec 15" },
    { text: "Commission a Western care pay benchmark", owner: "VP Total Rewards", due: "Jan 9" }
  ],
  calendar: [
    { time: "9:30", title: "HR leadership team", prep: "Lead with Western care attrition and the pilot proposal." },
    { time: "13:00", title: "Field safety review", prep: "Overtime 14%; align with the COO contractor surge." },
    { time: "15:30", title: "Talent review: Group Operations", prep: "Frontline leader bench in the West." }
  ],
  questions: ["Why is Western care attrition rising?", "Which field teams are above 20% overtime?", "What would a flexibility pilot cost?", "Summarize my brief in 3 bullets"]
},
/* ------------------------------------------------------- PRESIDENT, WIRELESS */
wireless: {
  readTime: "4 min",
  greeting: "Postpaid is beating plan for the third straight week; the question today is whether the flagship promo is buying growth we can afford.",
  stories: [
    { id: "wir-1", big: true, priority: "growth", confidence: "High", isNew: true,
      title: "Postpaid phone net adds 9% ahead of plan, but 41% of gross adds are on the flagship promo (plan 33%)",
      summary: "Volume is strong across Rogers and Fido. The mix is the issue: promo-heavy gross adds are lifting cost per gross add to $452 vs $425 plan. You and the CFO decide on the post-Dec 15 promo by Friday (Dec 11).",
      chart: { type: "line", unit: "%", label: "Flagship promo share of postpaid gross adds (weekly, %)", labels: ["Oct 26","Nov 2","Nov 9","Nov 16","Nov 23","Nov 30","Dec 7"], values: [29,31,32,34,38,40,41], target: 33 },
      whatChanged: "Postpaid phone net adds reached 18.4K week-to-date (plan 16.9K). The flagship promo share of gross adds rose to 41% (+1 pt WoW, +8 pts vs plan). Rogers brand drove 72% of the volume; Fido 21%.",
      whyItMatters: "Wireless is carrying the quarter (Adj. EBITDA 102.1% of plan MTD), but if the promo mix holds at 41% through Dec 31, the CFO estimates ~$14M of Q4 EBITDA is given back. A cap protects margin; removing the offer entirely risks the net-add lead going into Boxing Day.",
      drivers: [
        { text: "Black Friday demand carried into the first week of December", evidence: "Daily gross adds vs 3-year seasonality · D-1" },
        { text: "Digital channel converting the promo at 1.6x the store rate", evidence: "Sales channel mart · D-1" },
        { text: "Two competitors matched the device offer on Dec 3 and Dec 5", evidence: "Outside-in agent · public pricing pages" }
      ],
      unknowns: "Promo-acquired customers' 90-day churn is not yet measurable for this cohort; last year's equivalent cohort churned 0.2 pts higher.",
      nextQuestion: "What happens to net adds and EBITDA if we cap the promo at 35% of gross adds from Dec 16?",
      sources: ["Sales channel mart · D-1", "Device ledger · D-1", "Finance daily flash · D-1", "Public competitor pricing"], owner: "SVP Sales, Wireless" },
    { id: "wir-2", priority: "cx", confidence: "Medium", isNew: true,
      title: "Fido postpaid churn in Quebec up 11 bps in two weeks after a competitor flanker launched a $45/60GB plan",
      summary: "Total mobile churn is healthy at 0.98%, but Fido in Quebec is the exception. Port-outs are going mainly to one flanker brand.",
      chart: { type: "line", unit: "%", label: "Fido postpaid churn, Quebec (weekly, %)", labels: ["Oct 26","Nov 2","Nov 9","Nov 16","Nov 23","Nov 30","Dec 7"], values: [1.12,1.10,1.11,1.13,1.15,1.20,1.24], target: 1.15 },
      whatChanged: "Fido postpaid churn in Quebec reached 1.24% weekly (plan 1.15%). 58% of port-outs went to a single competitor flanker brand that launched a $45/60GB plan on Nov 24.",
      whyItMatters: "Fido is the main defence in the value segment. Left alone, this costs ~1.8K Fido subscribers in Q4 and pressures blended ARPU if we answer with a broad price cut.",
      drivers: [
        { text: "Competitor flanker $45/60GB plan launched Nov 24", evidence: "Outside-in agent · public pricing pages" },
        { text: "Port-outs concentrated in Montreal and Quebec City", evidence: "Port-out file · D-1" }
      ],
      unknowns: "Whether a targeted retention offer to at-risk Fido customers would be enough, or a public price response is needed.",
      nextQuestion: "How many Fido customers in Quebec are in the at-risk segment, and what would a targeted save offer cost?",
      sources: ["Port-out file · D-1", "Churn model scores · D-1", "Public competitor pricing"], owner: "GM, Fido" },
    { id: "wir-3", priority: "cx", confidence: "High", isNew: false,
      title: "Holiday store traffic up 7% WoW; wait times above 20 minutes in 14 Ontario stores",
      summary: "Retail is converting well, but long waits on weekends are starting to show in store NPS.",
      chart: { type: "bar", unit: "min", label: "Avg. weekend wait time by region (min)", labels: ["ON","QC","West","Atl."], values: [21,14,12,9], target: 15 },
      whatChanged: "Store traffic rose 7% week-over-week. 14 Ontario stores averaged more than 20 minutes of weekend wait time; store transactional NPS dipped 3 points in those stores.",
      whyItMatters: "The next two weekends are the biggest of the year. Every 5 minutes of wait above 15 minutes cuts walk-in conversion by ~4 pts.",
      drivers: [
        { text: "Staffing at 92% of the holiday schedule in the GTA", evidence: "Workforce management · D-1" },
        { text: "Device setup taking 9 min longer on the flagship launch", evidence: "Store POS + appointment system" }
      ],
      unknowns: "How much of the wait would online appointment booking absorb.",
      nextQuestion: "Which 14 stores are affected, and can we move staff from quieter stores this weekend?",
      sources: ["Store traffic counters · D-1", "Store tNPS survey · D-1", "Workforce management"], owner: "SVP Retail Ops" }
  ],
  takeaways: [
    "Postpaid phone net adds 18.4K WTD vs 16.9K plan, led by Rogers brand and digital.",
    "Decide by Dec 11: cap the flagship promo (41% of gross adds vs 33% plan).",
    "Fido churn in Quebec 1.24% vs 1.15% plan after a competitor flanker launch.",
    "Ontario store waits above 20 min in 14 stores ahead of the two biggest weekends."
  ],
  kpis: [
    { id: "w1", name: "Postpaid phone net adds (WTD)", value: "18.4K", delta: "+9% vs plan", dir: "up", good: true, status: "on", spark: [12,14,13,15,16,17,18.4] },
    { id: "w2", name: "Mobile phone churn (MTD)", value: "0.98%", delta: "-3 bps MoM", dir: "down", good: true, status: "on", spark: [1.05,1.03,1.02,1.01,1.0,0.99,0.98] },
    { id: "w3", name: "Blended mobile ARPU", value: "$57.80", delta: "+0.4% YoY", dir: "up", good: true, status: "on", spark: [57.2,57.3,57.4,57.5,57.6,57.7,57.8] },
    { id: "w4", name: "Cost per gross add", value: "$452", delta: "+6% vs plan", dir: "up", good: false, status: "off", spark: [412,415,418,421,436,447,452] },
    { id: "w5", name: "Fido churn, Quebec (weekly)", value: "1.24%", delta: "+11 bps in 2 wks", dir: "up", good: false, status: "off", spark: [1.12,1.10,1.11,1.13,1.15,1.20,1.24] },
    { id: "w6", name: "5G plan upgrades (WTD)", value: "26.3K", delta: "+12% WoW", dir: "up", good: true, status: "on", spark: [18,19,21,22,23,24,26.3] },
    { id: "w7", name: "Digital share of sales", value: "34%", delta: "+2 pts MoM", dir: "up", good: true, status: "on", spark: [29,30,31,31,32,33,34] }
  ],
  news: [
    { ...sample("Competitor flanker brand launches $45/60GB plan in Quebec and Ontario", "Company press release", "Competitor pricing"), why: "Directly linked to the rise in Fido churn in Quebec." },
    { ...sample("Canadian holiday retail sales forecast to grow ~3% year-over-year", "Retail Council of Canada", "Retail / Consumer"), why: "Sets the demand baseline for the last two holiday weekends." },
    { ...NEWS.crtc, why: "Watch the regulatory tone on competitor complaints; no direct wireless impact today." }
  ],
  decisions: [
    { text: "Decide whether to cap the flagship device promotion after Dec 15", owner: "President, Wireless + CFO", due: "Dec 11" },
    { text: "Approve a targeted Fido save offer for at-risk Quebec customers", owner: "GM, Fido", due: "Dec 14" }
  ],
  calendar: [
    { time: "8:30", title: "ELT weekly operating review", prep: "Lead with wireless momentum; flag the promo mix decision with the CFO." },
    { time: "11:00", title: "Promo decision prep with FP&A", prep: "Ask for net adds and EBITDA at a 35% and 33% promo cap." },
    { time: "15:00", title: "Store visit · Yorkdale", prep: "One of the 14 stores with weekend waits above 20 minutes." }
  ],
  questions: ["What if we cap the promo at 35%?", "Why is Fido churn up in Quebec?", "Which stores have the longest waits?", "Summarize my brief in 3 bullets"]
}
};
