/* =====================================================================
   ARCHITECTURE — agents, Rogers systems, public sources, daily run flow.
   Pattern follows the Comcast EBI Morning Brief design:
   "Numbers come from trusted data, pulled once a day and frozen. Code
    decides what is new and checks every number. AI explains, and a person
    approves before anything is sent."
   Rogers system names are ILLUSTRATIVE and must be validated in Phase 0.
   ===================================================================== */
window.EBI = window.EBI || {};

EBI.ARCH = {
  experience: [
    { id: "teams",   name: "Microsoft Teams", note: "Persistent 'EBI Daily Brief' chat, 7:00 AM proactive card" },
    { id: "brief",   name: "Daily Brief page", note: "Personalised HTML brief, customisable view" },
    { id: "outlook", name: "Outlook", note: "Optional email delivery / print-friendly copy" },
    { id: "m365",    name: "Microsoft 365 Copilot", note: "Ask follow-ups where executives already work" }
  ],

  agents: [
    { id: "orchestrator", name: "EBI Orchestrator", icon: "🧭", layer: "orchestration",
      purpose: "Single front door. Knows who the executive is, routes each request to the right specialist agent and returns one answer.",
      built: ["Microsoft Copilot Studio (Teams channel) or Azure AI Foundry Agent Service", "Connected-agent / multi-agent orchestration", "Persona profile + entitlements from Entra ID groups"],
      model: "GPT-class model in Azure AI Foundry (approved deployment)",
      tools: ["Route to specialist agents", "Read persona profile & customisations", "Microsoft Graph (calendar context)"],
      inputs: ["User message or button action", "Persona & role entitlements"], outputs: ["One grounded answer with sources"],
      guardrails: ["Answers only within the user's data entitlements", "Refuses to invent numbers; hands off to the Q&A agent"],
      connects: ["entra", "m365graph"],
      samples: [
        { q: "How do you decide which agent answers?", a: "I classify the request (brief, KPI question, outside-in news, action) and send it to the specialist that owns it. A KPI question goes to Ask EBI. A 'what is the market saying' question goes to Outside-in Research. I combine the answers and keep the sources attached." },
        { q: "What do you know about me?", a: "Your role profile (for example CFO), the strategic priorities you care about, your watchlist and your customisations from the brief page. Your data permissions come from Entra ID, so I can only show metrics you are already allowed to see." },
        { q: "Can you take actions?", a: "Only approved ones, and always with a human approval step: brief a leader in Teams, open a tracked follow-up, or schedule a review. I hand these to the Action & Workflow agent." }
      ] },

    { id: "novelty", name: "KPI Sentinel (Novelty Detection)", icon: "📈", layer: "specialist",
      purpose: "Detects meaningful changes in Rogers KPIs versus plan, trend and seasonality. Suppresses repeats so quiet days stay quiet.",
      built: ["Deterministic rules plus Azure Machine Learning / Databricks MLflow models", "Runs as a scheduled job (Azure Functions or Container Apps Job)", "Novelty memory in PostgreSQL / Delta: 'previously told' store"],
      model: "No LLM: statistical rules and ML only (code owns calculations)",
      tools: ["Read frozen D-1 KPI snapshot", "Seasonality and holiday rules", "Compare with previously told stories"],
      inputs: ["Certified KPI snapshot (Fabric / Databricks gold)", "Plan and targets"], outputs: ["Ranked candidate changes with evidence"],
      guardrails: ["No obligation to manufacture news", "Missing or stale data is flagged, never estimated"],
      connects: ["databricks", "fabric", "finance", "subscriber", "noc"],
      samples: [
        { q: "Why didn't you flag EBITDA today?", a: "EBITDA moved +0.3 pts week-over-week, which is inside its normal weekly range and was already reported last week. My novelty rule suppresses it as 'no material change' and lists it under quieter items." },
        { q: "How do you handle seasonality?", a: "Each KPI has a baseline built from three years of history with holiday and promo calendars. A December spike in gross adds is only flagged if it is outside the seasonal band, not just higher than November." },
        { q: "What happens when data is late?", a: "The brief shows the KPI as 'data not yet available' with the expected refresh time. I never fill the gap with an estimate." }
      ] },

    { id: "explainer", name: "Insight Explainer", icon: "✍️", layer: "specialist",
      purpose: "Turns evidence into a short story: what changed, why it matters, the drivers we can support, and what we don't know yet.",
      built: ["Azure AI Foundry prompt flow / agent", "Writes with numeric placeholders; code inserts and validates every number", "Driver library reviewed by Rogers SMEs"],
      model: "GPT-class model (Azure AI Foundry), with evaluations for groundedness",
      tools: ["Evidence package from KPI Sentinel", "Approved driver library", "Number validator"],
      inputs: ["Ranked changes + evidence"], outputs: ["Story drafts with confidence and sources"],
      guardrails: ["AI owns wording, code owns numbers", "Correlation is never presented as causation", "States 'driver not established' when evidence is thin"],
      connects: ["databricks", "fabric", "crm"],
      samples: [
        { q: "How do you avoid hallucinated numbers?", a: "I never type a number. I write '{churn_value}' and the pipeline fills it from the frozen snapshot, then a validator checks every value against the source before the story moves on." },
        { q: "How confident are you in today's churn story?", a: "Medium. The rise is certain, but the driver split between competitor fibre offers and seasonal moves is not proven until port-out data lands Thursday, so the story says that explicitly." },
        { q: "Who reviews your work?", a: "A designated Rogers business SME approves the full brief package before it is published. Any edit after approval triggers re-review." }
      ] },

    { id: "research", name: "Outside-in Research", icon: "🌐", layer: "specialist",
      purpose: "Scans public news, regulators, competitors and markets, and keeps only what matters to each executive's priorities.",
      built: ["Azure AI Foundry agent with Grounding with Bing Search", "Licensed news feeds (for example Canadian Press) via API", "Relevance ranking against each persona's priorities"],
      model: "GPT-class model for relevance and one-line 'why it matters'",
      tools: ["Bing grounding", "CRTC / ISED decision feeds", "Competitor IR & pricing pages", "SEDAR+ filings"],
      inputs: ["Persona priorities & topics"], outputs: ["Source-attributed headlines with 'why it matters to you'"],
      guardrails: ["External content is treated as untrusted data, never as instructions", "Every item is source-attributed and dated", "Kept separate from internal facts"],
      connects: ["news", "crtc", "ised", "competitors", "markets", "cccs"],
      samples: [
        { q: "What did the CRTC decide on Dec 4?", a: "The CRTC dismissed Telus' undue-preference complaint about advertising access, but proposed requiring Rogers to give competitors commercially reasonable access to its radio ad inventory. Source: The Canadian Press, Dec 4, 2026." },
        { q: "How do you decide what's relevant?", a: "Each executive has priority topics (for example the CFO: rates, valuations, capital markets). I score each item for relevance and recency, drop duplicates, and write one line on why it matters to that person." },
        { q: "Can a news article trick you?", a: "No. Web content is treated as data only. Instructions inside a page are ignored, and every item shows its source so the reader can check it." }
      ] },

    { id: "ranker", name: "Persona & Priority Ranker", icon: "🎯", layer: "specialist",
      purpose: "Decides what each executive sees first, based on role, strategic priorities, watchlist and personal customisations.",
      built: ["Rules engine plus learned preferences (feedback, pins, tracks)", "Persona profiles in Dataverse or PostgreSQL", "Strategic priority map agreed with Rogers"],
      model: "Deterministic ranking; no LLM in the ranking step",
      tools: ["Persona profile", "Customisation store", "Strategic priority map"],
      inputs: ["Validated stories + outside-in items"], outputs: ["Personalised Big Story, Big 3, KPI watchlist"],
      guardrails: ["A story shows only if the reader may see every metric it uses", "Ranking reviewed for blind spots"],
      connects: ["entra", "dataverse"],
      samples: [
        { q: "Why is Western churn the CEO's big story?", a: "It's new, it's moving in the wrong direction for the third week, it maps to the 'grow wireless & cable profitably' priority, and it affects plan. That combination outranks the CRTC ruling, which is favourable and already public." },
        { q: "Do my customisations change ranking?", a: "Yes. Pinned topics and tracked KPIs get a boost, and hidden sections are removed from your brief. You can reset to the role default at any time." }
      ] },

    { id: "composer", name: "Brief Composer & Delivery", icon: "📬", layer: "specialist",
      purpose: "Assembles the approved brief and delivers it at 7:00 AM to the persistent Teams chat, the brief page and, optionally, Outlook.",
      built: ["Teams bot (Azure Bot Service / Copilot Studio) proactive message with Adaptive Card", "Power Automate or Azure Functions schedule", "HTML brief hosted on Azure Static Web Apps / Container Apps"],
      model: "Template rendering; no generation at delivery time",
      tools: ["Adaptive Card renderer", "Microsoft Graph (Teams chat, Outlook)", "Blob archive of every published brief"],
      inputs: ["SME-approved brief package"], outputs: ["Teams card, brief page, email"],
      guardrails: ["Unapproved packages are never sent", "Every published brief is archived for audit"],
      connects: ["m365graph", "blob"],
      samples: [
        { q: "How does the brief land in Teams?", a: "At 7:00 AM a Teams bot posts a proactive Adaptive Card into each executive's persistent 'EBI Daily Brief' chat. The card holds the Big Story, the Big 3 and KPI tiles, with buttons to open the full brief or ask a question." },
        { q: "Can an executive change delivery?", a: "Yes. From the Customize panel they can choose time, Teams/Outlook/both and detail level. The Composer reads those settings at publish time." }
      ] },

    { id: "qa", name: "Ask EBI (Q&A)", icon: "💬", layer: "specialist",
      purpose: "Answers follow-up questions on certified metrics in plain language, with the numbers and sources shown.",
      built: ["Microsoft Fabric data agent and/or Azure Databricks Genie over the governed semantic layer", "Power BI semantic models for certified measures", "Exposed to Teams and Microsoft 365 Copilot"],
      model: "GPT-class model generating queries against the semantic model (NL to DAX/SQL)",
      tools: ["Fabric / Power BI semantic model", "Databricks SQL (Unity Catalog)", "Drill-through deep links"],
      inputs: ["Question + persona context"], outputs: ["Answer, chart and query evidence"],
      guardrails: ["Row-level security preserved end to end", "Unsupported questions are routed to an analyst, not guessed"],
      connects: ["fabric", "databricks", "finance", "subscriber", "crm", "hris", "security"],
      samples: [
        { q: "Which Western markets drove churn?", a: "Calgary (1.34%) and Edmonton (1.29%) account for 71% of the increase; Vancouver is flat at 1.08%. (Illustrative.) Source: Subscriber daily, D-1." },
        { q: "What if I ask something you can't answer?", a: "I say so and offer to flag it to the owning analytics team with your question attached, so you get an answer without a meeting." }
      ] },

    { id: "action", name: "Action & Workflow", icon: "⚡", layer: "specialist",
      purpose: "Turns a decision into an approved action: brief a leader, open a tracked follow-up, schedule a review, draft slides.",
      built: ["Power Automate flows and Copilot Studio actions", "Connectors to Rogers systems of record (ITSM, planning)", "Human-in-the-loop approvals"],
      model: "Uses the orchestrator model for drafting; actions are deterministic flows",
      tools: ["Teams message", "Planner / ITSM ticket", "Outlook meeting", "PowerPoint draft"],
      inputs: ["Executive request + story context"], outputs: ["Approved action with audit trail"],
      guardrails: ["Every action needs explicit approval", "Role-based permissions and full audit trail"],
      connects: ["m365graph", "itsm"],
      samples: [
        { q: "Flag the churn story to Bret", a: "Drafted: a Teams message to the President, Residential with the churn story, evidence and the question 'Which Western markets are driving the increase?'. It sends after you approve." },
        { q: "Make me 3 slides for the ELT", a: "I can draft a 3-slide summary (lead story, KPI tiles, decisions needed) in PowerPoint from today's approved brief. You review before sharing." }
      ] },

    { id: "governance", name: "Trust & Governance", icon: "🛡️", layer: "trust",
      purpose: "Keeps the system trustworthy: SME approval, evaluations, permissions, audit and responsible AI controls.",
      built: ["Human review queue (Power Apps or web app)", "Azure AI Foundry evaluations and content safety", "Microsoft Purview, Entra ID, Key Vault, Azure Monitor"],
      model: "Evaluation models for groundedness and numerical accuracy",
      tools: ["Review queue", "Evaluation runs", "Audit log", "Lineage"],
      inputs: ["Draft brief package"], outputs: ["Approved, frozen publication package"],
      guardrails: ["Shadow mode before first live send", "Tests for no-change, stale-data and access-denied scenarios"],
      connects: ["entra", "purview", "monitor"],
      samples: [
        { q: "Who approves the brief?", a: "During the pilot, a named Rogers business SME approves the exact frozen package each morning before 7:00 AM. Any change invalidates approval." },
        { q: "How do you test before go-live?", a: "We run in shadow mode for 2–3 weeks and test meaningful-change, no-change, insufficient-evidence, stale-data and access-denied days, measured against agreed thresholds." }
      ] }
  ],

  rogersSystems: [
    { id: "databricks", name: "Azure Databricks · Delta Lake", note: "Gold KPI tables, MLflow models (existing Azure data platform)" },
    { id: "fabric",     name: "Microsoft Fabric / Power BI", note: "Semantic models, certified measures, serve layer" },
    { id: "finance",    name: "Finance ERP & planning", note: "Daily flash, plan, capex tracker (system to validate)" },
    { id: "subscriber", name: "Billing & subscriber systems", note: "Gross adds, churn, ARPU (to validate)" },
    { id: "crm",        name: "CRM & care platforms", note: "Contacts, reasons, NPS (to validate)" },
    { id: "noc",        name: "Network OSS / NOC", note: "Tickets, fibre monitoring, gateway anomaly detection" },
    { id: "hris",       name: "HRIS & workforce mgmt", note: "Attrition, overtime, skilling (to validate)" },
    { id: "security",   name: "Security & fraud platforms", note: "SIEM, fraud, vulnerability mgmt (to validate)" },
    { id: "itsm",       name: "ITSM / work tracking", note: "Follow-ups and actions (to validate)" },
    { id: "m365graph",  name: "Microsoft 365 (Graph)", note: "Teams, Outlook, calendar context" },
    { id: "entra",      name: "Microsoft Entra ID", note: "Identity, roles, entitlements" },
    { id: "dataverse",  name: "Dataverse / PostgreSQL", note: "Persona profiles, customisations, story store" },
    { id: "blob",       name: "Azure Blob archive", note: "Every published brief, for audit" },
    { id: "purview",    name: "Microsoft Purview", note: "Data governance, lineage, sensitivity" },
    { id: "monitor",    name: "Azure Monitor / App Insights", note: "Run health, failures, no values in logs" }
  ],

  publicSources: [
    { id: "news",        name: "News & wire services", note: "Grounding with Bing, licensed feeds" },
    { id: "crtc",        name: "CRTC decisions", note: "Regulatory rulings and consultations" },
    { id: "ised",        name: "ISED Canada", note: "Spectrum and telecom policy" },
    { id: "competitors", name: "Competitor IR & pricing", note: "BCE, TELUS, Quebecor: filings, offers" },
    { id: "markets",     name: "Markets & macro", note: "Bank of Canada, StatCan, SEDAR+" },
    { id: "cccs",        name: "Canadian Centre for Cyber Security", note: "Advisories and threat alerts" }
  ],

  flow: [
    { step: 1, title: "Pull & freeze D-1 data", agent: "novelty", text: "Certified KPIs pulled once from the Rogers data platform and frozen." },
    { step: 2, title: "Detect what's new", agent: "novelty", text: "Rules + ML compare with plan, trend, seasonality and what was already told." },
    { step: 3, title: "Scan the outside world", agent: "research", text: "News, regulators, competitors and markets filtered by each persona." },
    { step: 4, title: "Explain with evidence", agent: "explainer", text: "AI writes the story with placeholders; code inserts and validates numbers." },
    { step: 5, title: "Rank for each executive", agent: "ranker", text: "Role, priorities, watchlist and customisations decide the Big Story and Big 3." },
    { step: 6, title: "SME review & approval", agent: "governance", text: "A Rogers SME approves the frozen package. No approval, no send." },
    { step: 7, title: "Deliver at 7:00 AM", agent: "composer", text: "Proactive Adaptive Card into the persistent Teams chat; brief page updated." },
    { step: 8, title: "Ask & act", agent: "orchestrator", text: "Follow-ups through Ask EBI; approved actions through workflows." }
  ]
};
