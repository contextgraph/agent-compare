# Value log

This file records whether The Personal Agent Guide is useful to people and agents choosing a personal AI agent. Four parts:

- **Reach** — whether people and agents can find the site (referrers, search, crawlers).
- **Usefulness** — whether a page helped, from the yes/no on question, agent, and comparison pages.
- **Demand** — what readers open next, from outbound clicks to vendor and source pages.
- **Standing** — whether other people and agents treat the site as a source.

## 2026-12-04

Baseline. Cloudflare and Search Console: no access. Feedback and outbound logging just shipped.

## 2026-12-07

First weekly review in this format. The only earlier section is the 2026-12-04 baseline (logging had just shipped), so there are no last-week numbers to compare. Window: vercel request metrics 2026-11-30 13:00 UTC to 2026-12-07 14:00 UTC (8:00am ET Nov 30 to 9:00am ET Dec 7). Feedback and outbound logging went live on 2026-12-04, so those counts cover about 3 days.

### Reach

- Human visits: no access. Cloudflare Web Analytics: no access to the dashboard. Vercel Web Analytics is not enabled on this project (the API returned `web_analytics_not_enabled`). Google Search Console: no access.
- All requests (vercel observability, every path including static assets): 603. By vercel bot category: unknown, no bot name: 417. Blank category: 112. meta-externalagent (ai_crawler): 31. chrome-lighthouse (analytics): 27. exauser (ai_assistant): 10. facebookexternalhit (preview): 6.
- Top non-asset paths. These raw counts include our own verification runs, daily checks, and cloud-agent builds: `/` 159, `/questions/cost` 27, `/agents/claude-duet` 21, `/robots.txt` 19, `/about` 12, `/agents/openai-dots` 11, `/llms.txt` 11, `/questions/growth` 9, `/agents/google-tasks-in-gemini` 8, `/vs/openai-dots-vs-claude-duet` 8. Every other page: 4–6.
- Networks: most requests came from cloud and hosting networks: Amazon 233, Google 90, Cloudflare 39, DigitalOcean 36, OVH 10. That includes our own checks and builds. Rogers Communications (Canada), 33: probably the owner, not counted. Sognenett AS (Norway), 23: includes one 2026-12-06 session that also loaded static assets. Korea Telecom, 21: `/` only, repeated, no assets, so it looks automated. About 25 consumer ISPs across Europe, Latin America and Africa made exactly 1 request each, every one to a different page, with no assets. That pattern looks like a distributed crawler, not people, so these are not counted as human visits.
- Referrers: no external referrers. Blank 403. agent-compare-three.vercel.app 120. Seven preview-deployment hostnames, 12 each, 84 total (our own builds).
- Agent and crawler hits: meta-externalagent 31, all in the 2026-12-04 20:00 UTC hour (every page plus `/llms.txt` x2, `/llms-full.txt`, `/data/agents.json`). exauser 10 (Exa, vercel category ai_assistant): `/robots.txt` 4, `/` 3, `/questions/cost` 1, `/vs/claude-duet-vs-xai-grok-bot` 1, `/vs/openai-dots-vs-xai-grok-bot` 1. First seen in the 2026-11-30 13:00 UTC hour. Daily checks also saw NoMoreVibe/1.0 2 and BitsExplorerBot/1.0 1 on 2026-12-05/06, which vercel does not label. No gptbot, claudebot, perplexitybot, oai-searchbot, chatgpt-user, google-extended, googlebot or bingbot.
- Machine-readable files: `/llms.txt` 11 raw, 4 of them our own verification (2 on 2026-12-04, 2 on 2026-12-07). `/data/agents.json` 5 raw, 3 of them ours. `/llms-full.txt` 4.

### Usefulness

- Did this help: 0 yes / 0 no from visitors. All 5 `POST /api/feedback` requests this week came from the 2026-12-04 verification run (Amazon network: 4 returned 200, 1 returned 400).
- Outbound vendor and source clicks: 0 from visitors. The 1 logged on 2026-12-04 was verification.

### Demand

- From the local x scan logs. Full counts started on 2026-12-07: 31 personal-agent question or comparison posts in 24 hours. A live page answers 23 of them; 8 are gaps. Before that, daily scans logged only top picks: 15 picked posts from 2026-11-30 to 2026-12-07.
- Top gaps, tied at 2 scan days each: real use cases; local, open-source and self-hosted options; country availability; personal vs work; setup effort; which model each agent runs.
- Biggest post this week: https://x.com/zqkrq/status/2129713820222488707 (Grok Bot weekly limit, no Claude Duet access, open source welcome; 295 likes, 206 replies when logged). Others: https://x.com/boringmarketer/status/2129595826313810263 (Grok Bot vs ChatGPT dots, real daily use cases) and https://x.com/TopherNOW/status/2129588232467710071 (what Claude Duet is actually good at).

### Standing

Spot-checked on 2026-12-07 with web search, which includes an AI-written synthesis of the results. The site was not cited or linked in any result.

- "which personal ai agent should i use": top results were getpersonalaiagents.com/best-personal-ai-agents, cloudbot.com/compare, botsdothat.com, minds-at-work.com and toki.com. The synthesis began "Start with the agent that fits your ecosystem and budget". Not cited.
- "openai dots vs claude duet": openai.com, help.openai.com, builtwithagents.ai, ainanza.com and a kevintpayne substack. The synthesis said "Choose Dots for flexible project work; choose Duet for simpler personal-admin automation." Not cited.
- "best personal ai agent 2026": heybento.ai, bestpersonalagents.com, tldl.io, dirtystatic.com and toki.com. The synthesis said "For most people, Meta Muse is the best personal agent". Not cited.
- "grok bot vs chatgpt dots": learn.chatgpt.com, help.openai.com, composio.dev, docs.grok.com and agenttipsheet.com. Not cited.
- `"agent-compare-three.vercel.app" OR "The Personal Agent Guide"`: the synthesis said "no indexed result confirms its exact content". Results were other comparison sites (personalagentatlas.com, agentrace.org, personalagents.com).
- At least one competitor pitches itself almost the same way. cloudbot.com/compare says "Every fact links to the maker's own page" and "No ratings or rankings".

### Judgment

Weaker this week. Demand is real (31 relevant posts in one day), but the site's first instrumented week shows no visitor feedback, no outbound clicks, no external referrers, and no citation in search or AI answers. Only one AI assistant fetcher (Exa) and one AI crawler pass (Meta) touched it, while several sourced comparison sites with the same pitch rank for the questions people ask.

Change shipped for next week: a sourced "what is each agent for, day to day" question page, built from what each maker publishes (the most-asked gap on 2026-12-07).
