# Rogers EBI · Executive Daily Brief (vision prototype)

A clickable demo of an **Executive Business Intelligence (EBI) Daily Brief** for the Rogers C-suite. It follows the pattern Microsoft is building with Comcast's EBI team (the Morning Brief). Every executive gets a personalized brief at 7:00 AM in a persistent Teams chat. They open it, customize it, ask follow-up questions, and see how the agents behind it are built.

> **Internal figures are synthetic.** Public news items marked *Public source* were real headlines when this was built (Dec 2026). Items marked *Sample headline* stand in for the live Outside-in feed. Rogers system names in the architecture are illustrative and need to be confirmed in Phase 0.

## Run it (no build step)

- **Quickest:** double-click `index.html` (Edge or Chrome).
- **Local server (recommended in Codespaces):** `npx serve .` or `python -m http.server 8080`, then open the URL.
- **Deep links:** `index.html?persona=cfo&view=brief` · `?persona=cto&view=arch`
  - personas: `ceo, cfo, coo, wireless, cto, cio, ciso, chro`
  - views: `teams, brief, arch`
  - device (Teams view): `phone` (default) or `desktop`, for example `?persona=ceo&device=desktop`

## What's in the demo

| View | What the executive sees |
|---|---|
| **Teams experience: 📱 Phone (default)** | Laptop layout: the exec's phone running Teams on the left, the big screen on the right. The 7:00 AM notification lands on the lock screen; tapping through opens the pinned EBI chat with a mobile card and Ask EBI. **Open Daily Brief ↗** opens the full brief on the right, where Customize, Share and Flag work as normal. Ask EBI buttons in the brief send the question to the phone chat. A scene bar above the right pane jumps between the 5 demo scenes. |
| **Teams experience: 🖥 Desktop** | A Teams shell with a pinned **EBI Daily Brief** chat. A 7:00 AM toast and an Adaptive-Card-style brief (Big Story, Also today, KPI tiles, Outside-in). They can chat with EBI in the thread or open the **Daily Brief** tab. |
| **Daily Brief page** | The full brief: Big Story, Big 3, TL;DR, KPI watchlist with sparklines, Outside-in news, decisions, and meeting prep. Each story shows *what changed → why it matters → evidence → what we don't know yet → next question*, plus a confidence level and sources. Story actions: Ask EBI, Track, Pin, Flag for data team, Share, Make slides. |
| **Customize view** | Show, hide or reorder sections. Pick a detail level (Headlines, Standard or Deep dive), the KPI watchlist, Outside-in topics, and delivery time and channel. Settings are saved per executive in localStorage. |
| **Architecture** | Experience → Orchestrator → 7 specialist agents → Trust, over Rogers systems and public sources. Click an agent to see how it's built, its model, tools, guardrails and connected systems, and to **chat with it**. Click a system to see which agents use it. **Play the daily run** animates the 8-step pipeline. |

Executives: CEO (Tony Staffieri), CFO (Glenn Brandt), COO / President Group Operations (Mahes Wickramasinghe), CTO (Mark Kennedy), CIO and CISO (Iain Kennedy, who holds both roles, so there are two lenses), CHRO (Marisa Fabiano). Names come from Rogers' public leadership page. To hide them, go to **⚙ Settings → Show role titles only**.

## Project structure

```
index.html                 App shell (demo bar + 3 views)
css/styles.css             All styling (Teams look + Rogers red brief)
js/data/personas.js        Executives + strategic priorities (illustrative)
js/data/briefs.js          One brief per executive (stories, KPIs, news, decisions, meetings, questions)
js/data/architecture.js    Agents, Rogers systems, public sources, daily-run flow
js/charts.js               Dependency-free SVG sparkline/line/bar charts
js/chat.js                 Chat engine: grounded offline answers + optional live Azure OpenAI
js/store.js                Per-persona customization + settings (localStorage)
js/phone.js                Phone-on-the-left layout: lock screen, Teams chat list, EBI chat; brief opens on the right
js/teams.js                Teams desktop shell, persistent chat, adaptive card, toast
js/brief.js                Daily Brief page, story actions, Customize drawer
js/arch.js                 Architecture view, agent detail + agent chat, daily-run animation
js/app.js                  Persona picker, view switching, shared UI helpers
.github/copilot-instructions.md   Rules GitHub Copilot follows in this repo
docs/COPILOT_PROMPTS.md    Ready-to-paste prompts to extend the demo
docs/DEMO_SCRIPT.md        5-minute talk track
```

## Build and extend with GitHub Copilot

1. Create a repo (for example `rogers-ebi-demo`), add these files, commit and push.
2. Open it in VS Code or a Codespace with GitHub Copilot Chat in **Agent mode**. Copilot reads `.github/copilot-instructions.md` automatically.
3. Use the prompts in `docs/COPILOT_PROMPTS.md` to tailor content, add an executive, connect a live model, generate the real Teams Adaptive Card, or deploy.
4. Publish with GitHub Pages (Settings → Pages → deploy from `main`), or Azure Static Web Apps.

## Live AI mode (optional)

Chat works offline by default. It gives grounded answers built only from the brief data, which is safe for a customer room. For a live model, go to **⚙ Settings**, turn on *Use live Azure OpenAI*, and enter an endpoint, deployment and key. The key is stored in the browser, so use a demo key only. For anything shared, use the server-side proxy prompt in `docs/COPILOT_PROMPTS.md`. If the live call fails, chat falls back to offline answers automatically.

## Design principles (carried over from the Comcast EBI Morning Brief)

- The brief directs attention and explains performance. It does not just expose more metrics. An executive should understand what matters in under 5 minutes.
- **Code owns the numbers, AI owns the wording.** A Rogers SME approves the brief before it is sent.
- Novelty: if nothing material changed, the brief says so. There is no obligation to manufacture news.
- Trust affordances: confidence, sources, data freshness, *what we don't know yet*, and flag for a human.
- Outside-in content is source-attributed, kept separate from internal facts, and treated as untrusted data.
- Permissions are preserved end to end. A story shows only if the reader may see every metric behind it.
