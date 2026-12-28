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

## 2026-12-14

Window: vercel request metrics 2026-12-07 14:00 UTC to 2026-12-14 14:00 UTC (9:00am ET Dec 7 to 9:00am ET Dec 14). Compared with the 2026-12-07 section (2026-11-30 13:00 UTC to 2026-12-07 14:00 UTC). Raw counts include our own daily checks, verification runs and preview builds.

### Reach

- Human visits: no access. Cloudflare Web Analytics: no access. Vercel Web Analytics: not enabled. Google Search Console: no access. Daily logs saw a few browser-like sessions that loaded the hub plus static assets: Google LLC (2026-12-10 03:20 UTC); Google LLC US, Google LLC NL and Superonline Turkey within minutes of each other (2026-12-10 19:09–19:17 UTC); LogicWeb US (2026-12-11 05:46 UTC); DigitalOcean SG (2026-12-12 02:20 UTC). None is identifiable as a person, so none is counted.
- All requests: 936 (all environments), 934 production. Last week: 603. Up 55%, but OVH SAS alone made 433 (last week 10), mostly one ip (40.160.130.236) that loads only the hub and assets with rotating user agents, plus config/key-path probing (/config.json, /env-status, /api/keys and similar). Without OVH: about 503 vs about 593.
- By vercel bot label: unknown, no name 641; blank 56; meta-webindexer (ai_crawler) 102, new; claudebot (ai_crawler) 43, new; exasearchbot (search_engine_crawler) 40, new; exauser (ai_assistant) 29 (last week 10); facebookexternalhit (preview) 22 (last week 6); meta-externalagent (ai_crawler) 1 (last week 31); chrome-lighthouse 0 (last week 27). Labeled AI crawler and assistant hits: 215 vs 41.
- Also seen in daily logs, not labeled by vercel: HatchFeed/1.0 (link preview for agent.meta.ai, 4 agent-page hits on 2026-12-14), GrokProductImages/1.0 (3 hits, /favicon.ico only, 404), coding CLIs (claude-cli, codex) fetching / a few times.
- Top non-asset paths: / 150, /robots.txt 27, /llms.txt 19, /agents/meta-muse 16, /agents/google-tasks-in-gemini 13, /agents/openai-dots 13, /questions/cost 13, /questions/use-cases 12 (new last week), /sitemap.xml 12, /data/agents.json 11, /questions/growth 11, /agents/claude-duet 10, /vs/google-tasks-in-gemini-vs-meta-muse 10. /agents/microsoft-copilot-tasks was requested 2 times (404), by ExaUser.
- Referrers: no external referrers. Blank 829, agent-compare-three.vercel.app 81, two preview hostnames 24 (our builds).
- Machine-readable files, raw: /llms.txt 19, /data/agents.json 11, /llms-full.txt 7. Outside readers (excluding our checks, from the daily log): /llms.txt read by ExaSearchBot (2026-12-10), ClaudeBot, ExaUser and an unlabeled Pixel 6 client (2026-12-10/11), and meta-webindexer (2026-12-13): 5 distinct readers. /data/agents.json read by ClaudeBot, the Pixel 6 client and meta-webindexer: 3. Last week's outside readers per the 2026-12-05 daily line: meta-externalagent and one unlabeled "Mozilla/5.0 (compatible)" client.

### Usefulness

- Did this help: 0 yes / 0 no from visitors (last week 0 / 0).
- Outbound vendor and source clicks: 0 (last week 0).

### Demand

- X scans on 5 days (2026-12-08, 09, 10, 11, 14; the weekend of 2026-12-12/13 was not scanned): 116 personal-agent question or comparison posts, 74 answered by a live page (64%), 42 gaps. Daily average 23 posts. Last week had one full-count day (2026-12-07): 31 posts, 23 answered (74%), 8 gaps.
- Most-asked gaps (scan days raising each, all time): local data and open-source/self-hosted options 5; built for one person vs work or a team 4; which countries can use each agent 3; where each agent can shop 3.
- Notable posts: https://x.com/AnirudhKejriwal/status/2132399935874281612 (hands-on comparison of Muse, Instinct, dots, Duet and Grok Bot; values watching and taking over the agent's browser), https://x.com/TaesanD7/status/2132457928762216943 (Grok Bot Super/Ultra weekly limits used up in 1–2 days; Muse as the alternative).

### Standing

Spot-checked on 2026-12-14 with web search, which includes an AI-written synthesis. The site was not cited or linked in any result (same as last week).

- "which personal ai agent should i use": liamding.com/en/agents, apnews.com ("One Tech Tip: Which personal AI agents are best suited for particular tasks"), agentunfolded.com, tldl.io, spiritt.ai. Not cited.
- "openai dots vs claude duet": ankitaglawe.com, engadget.com, nikhilshukla.dev, astradot.org, agentfred.ai. Not cited.
- "best personal ai agent 2026": followagents.com (ranks OpenClaw, Hermes Agent and others), aidedex.com ("Personal AI agents list: status, countries, prices"), heybento.ai, agentsai.fyi, aiagentcomparisons.com. Not cited.
- "grok bot vs chatgpt dots": coldiq.com, botagents24.com, gpt.space, composio.dev, a youtube video. Not cited.
- "which countries is claude duet available in": pasqualepillitteri.it ("Claude Duet drops its waitlist and opens in 153 countries"), i10x.ai, betterclaw.io, rollout.watch. Not cited.
- Exact-name search for "agent-compare-three.vercel.app" OR "The Personal Agent Guide": no result for this site.

### Judgment

Unclear: stronger on the agent side, no evidence on the human side. Labeled AI crawler and assistant hits rose from 41 to 215, and three new AI crawlers (ClaudeBot, meta-webindexer, ExaSearchBot) read llms.txt or agents.json. X demand held at about 23 relevant posts a day, with about a third unanswered. But there were still no external referrers, no feedback, no outbound clicks and no citations in search or AI answers.

Change shipped for next week: a sourced "which countries and plans can use each agent today?" question page (/questions/availability), the third most-asked gap, made timely by the 2026-12-10/11 availability changes, and a topic that ranking competitors (aidedex.com) already cover.

## 2026-12-21

Window: vercel request metrics 2026-12-14 14:00 UTC to 2026-12-21 14:00 UTC (9:00am ET Dec 14 to 9:00am ET Dec 21). Compared with the 2026-12-14 section (2026-12-07 14:00 UTC to 2026-12-14 14:00 UTC). Raw counts include our own daily checks, verification runs and preview builds.

### Reach

- Human visits: no access. Cloudflare Web Analytics: no access. Vercel Web Analytics: not enabled. Google Search Console: no access. On 2026-12-15, daily logs saw the first two browser sessions carrying external search referrers (bing.com on / from Level 3 US, and www.google.com on a page + static assets), plus several unlabeled browser-like sessions; none is verified as a distinct human count without analytics access.
- All requests: 1,836 production (last week: 934 production / 936 all). Up 96%. OVH SAS dropped from 433 to 153, so non-OVH requests rose from about 503 to 1,683 (+235%).
- By vercel bot label: meta-webindexer (ai_crawler) 743 (last week 102); unknown, no name 604 (last week 641); exauser (ai_assistant) 168 (last week 29); blank 164 (last week 56); facebookexternalhit (preview) 74 (last week 22); exasearchbot (search_engine_crawler) 71 (last week 40); duckassistbot (ai_assistant) 6, new (first seen 2026-12-20); duckduckbot (search_engine_crawler) 5, new (first seen 2026-12-20); meta-externalagent (ai_crawler) 1 (last week 1); claudebot 0 (last week 43). Labeled AI crawler, assistant and search-bot hits: 994 vs 215 (+362%).
- Top non-asset paths: / 258, /agents/google-tasks-in-gemini 162, /agents/meta-muse 136, /agents/claude-duet 94, /agents/openai-dots 79, /robots.txt 68, /vs/google-tasks-in-gemini-vs-meta-muse 62, /questions/growth 55, /vs/xai-grok-bot-vs-meta-muse 51, /vs/openai-dots-vs-google-tasks-in-gemini 49, /vs/claude-duet-vs-meta-muse 44, /agents/xai-grok-bot 42, /about 28, /llms-full.txt 19, /questions/use-cases 19, /questions/availability 18 (new last week), /llms.txt 10, /questions/ask-before-sending-or-spending 9, /questions/cost 8, /data/agents.json 6.
- Referrers: first external search referrers in the log — bing.com 1 and www.google.com 1 (both 2026-12-15; last week 0 external referrers). Blank 1,626, agent-compare-three.vercel.app 136, six preview hostnames 12 each (72).
- Machine-readable files, raw: /llms-full.txt 19 (last week 7), /llms.txt 10 (last week 19), /data/agents.json 6 (last week 11). Outside readers from daily logs: meta-webindexer fetched /llms-full.txt repeatedly across 6 of 7 days (14+ hits), ExaSearchBot fetched /llms-full.txt twice, and the unlabeled Pixel 6 client fetched /llms.txt, /llms-full.txt and /data/agents.json on Dec 15 and Dec 17.

### Usefulness

- Did this help: 0 yes / 0 no from visitors (0 POST /api/feedback requests; last week 0 / 0).
- Outbound vendor and source clicks: 0 (no runtime log lines; last week 0).

### Demand

- X scans on 5 days (2026-12-15, 16, 17, 18, 21; weekend 2026-12-19/20 not scanned): 102 personal-agent question or comparison posts, 46 answered by a live page (45%), 56 gaps (55%). Daily average 20.4 posts (last week: 116 posts, 74 answered / 64%, 42 gaps, avg 23.2).
- Top gaps this week: usage limits / shared pools / extra credits 15 (all 5 scan days); open-source / self-hosted / local 9; one person vs work / team 7; claude duet vs plain claude / claude projects 5 (all 5 scan days); instinct (not listed) 3; openai skydive (not listed) 3.
- Notable posts: https://x.com/nvandewetering/status/2134811085446561994 (compares Muse vs Grok Bot on value, usage limits/efficiency, and data trust; 59 likes), https://x.com/ashleyschendel/status/2133904789796790531 (running multiple Grok Bot scheduled routines burns weekly credits fast), https://x.com/priteshlakhani/status/2134880083043377209 (asks if Instinct is underrated or if Muse, Grok Bot, and Duet are overcharging).

### Standing

Spot-checked on 2026-12-21 with web search. The site was not cited or linked in any result (same as last week).

- "which personal ai agent should i use": liamding.com/en/agents, agentunfolded.com, cheqq.ai, spiritt.ai, resources.rework.com. Not cited.
- "openai dots vs claude duet": ankitaglawe.com, engadget.com, astradot.org, nikhilshukla.dev, lleg.dev. Not cited.
- "best personal ai agent 2026": aidedex.com, bestpersonalagents.com, heybento.ai, followagents.com, agentsai.fyi. Not cited.
- "grok bot vs chatgpt dots": botagents24.com, gpt.space, powerdrill.ai, composio.dev, resources.rework.com. Not cited.
- "which countries is claude duet available in": pasqualepillitteri.it, i10x.ai, betterclaw.io, ainanza.com. Not cited.
- Exact-name search for "agent-compare-three.vercel.app" OR "The Personal Agent Guide": simular.ai, alien.org, personalagents.com, ego.app, betterclaw.io. Not cited.

### Judgment

Unclear (tilting stronger on agent discovery, still unproven on humans): labeled AI crawler/assistant/search-bot hits jumped 4.6x (215 to 994) with DuckAssistBot and DuckDuckBot appearing for the first time, non-OVH traffic tripled, and we saw the first two search referrers (Bing and Google). X demand stayed steady at ~20 posts/day with gap rate rising to 55% as shoppers hit usage-limit walls. Still 0 feedback, 0 outbound clicks, and 0 search/AI citations.

Change shipped for next week: a sourced "how much usage do you get per plan, and what happens when you hit the limit?" question page (/questions/limits), addressing the #1 X demand gap this week (15 posts across all 5 scan days).

## 2026-12-28

Window: vercel request metrics 2026-12-21 13:50 UTC to 2026-12-28 13:50 UTC (7 days). Compared with the 2026-12-21 section (2026-12-14 14:00 UTC to 2026-12-21 14:00 UTC). Raw counts include our own daily checks, verification runs and preview builds.

### Reach

- Human visits: no verified count (no Cloudflare access). Cloudflare Web Analytics: no access. Google Search Console: no access. One browser session loaded a page plus static assets with an external search referrer: kagi.com on /vs/openai-dots-vs-claude-duet (Chrome/159 Windows, Eir Broadband IE, 9 requests on 2026-12-23 18:42 UTC).
- All requests: 1,142 production (last week: 1,836; -38%). OVH SAS dropped from 153 to 94, so non-OVH requests were 1,048 (last week: 1,683; -38%).
- By vercel bot label: meta-webindexer (ai_crawler) 390 (last week 743); exauser (ai_assistant) 229 (last week 168, +36%); unknown, no name 219 (last week 604); exasearchbot (search_engine_crawler) 137 (last week 71, +93%); duckduckbot (search_engine_crawler) 50 (last week 5, 10x); facebookexternalhit (preview) 44 (last week 74); blank 41 (last week 164); duckassistbot (ai_assistant) 31 (last week 6, 5x); meta-externalagent (ai_crawler) 1 (last week 1). Total labeled AI crawler, assistant and search-bot hits: 882 vs 994 (-11%); excluding Meta's indexer, assistant and search-bot hits (exauser, exasearchbot, duckduckbot, duckassistbot) rose from 250 to 447 (+79%).
- Top non-asset paths: / 141, /agents/google-tasks-in-gemini 113, /robots.txt 92, /agents/meta-muse 76, /agents/openai-dots 76, /agents/claude-duet 71, /questions/growth 47, /questions/availability 39, /vs/google-tasks-in-gemini-vs-meta-muse 36, /vs/xai-grok-bot-vs-meta-muse 32, /vs/claude-duet-vs-meta-muse 31, /about 25, /vs/openai-dots-vs-meta-muse 25, /vs/google-tasks-in-gemini-vs-xai-grok-bot 20, /vs/claude-duet-vs-google-tasks-in-gemini 19, /vs/openai-dots-vs-claude-duet 19, /agents/xai-grok-bot 18, /vs/openai-dots-vs-xai-grok-bot 16, /vs/claude-duet-vs-xai-grok-bot 14, /questions/limits 11 (new last week), /sitemap.xml 10.
- Referrers: kagi.com 1 (new external search referrer on 2026-12-23; last week: bing.com 1 and www.google.com 1). Blank 1,083, agent-compare-three.vercel.app 46, agent-compare-r5y7byjmb-contextgraph.vercel.app 12.
- Machine-readable files, raw: /llms-full.txt 7 (last week 19), /llms.txt 7 (last week 10), /data/agents.json 3 (last week 6). Outside readers from daily logs: ExaUser fetched /llms.txt (1) and /data/agents.json (1) on Dec 21 and made its first saved fetches of /llms-full.txt (5 outside hits on Dec 28); ExaSearchBot fetched /llms-full.txt (1 on Dec 27); meta-webindexer fetched /llms-full.txt (1 on Dec 21).

### Usefulness

- Did this help: 0 yes / 0 no (0 POST /api/feedback requests; last week 0 / 0).
- Outbound vendor and source clicks: 0 (no runtime log lines; last week 0).

### Demand

- X scans on 5 days (2026-12-22, 23, 24, 25, 28; weekend 2026-12-26/27 not scanned): 149 personal-agent question or comparison posts, 64 answered by a live page (43%), 85 gaps (57%). Daily average 29.8 posts (last week: 102 posts, 46 answered / 45%, 56 gaps, avg 20.4; +46%).
- Top gaps this week: open-source / local / self-hosted 25 (all 5 scan days); model choice / visibility / hidden routing 11 (4 of 5 scan days); device / OS / hardware support 8; portability / switching cost 8 (all 5 scan days); one person vs work / team 7; agent-to-agent / multiplayer 7; instinct (not listed) 5; claude duet vs plain claude / projects 4.
- Notable posts: https://x.com/songjun/status/2135974688723718453 (tests Grok Bot, Meta Muse, and Pickle vs local DeepSeek-V4.1; 48 likes), https://x.com/petergyang/status/2137205644487016521 (a16z podcast comparing Grok Bot, Muse, Duet, Dots, and Instinct; 39 likes, 9.5k views), https://x.com/0xRemakw/status/2135727546670981274 (stopped paying for Grok Bot over opaque baseline and hidden model).

### Standing

Spot-checked on 2026-12-28 with web search. The site was not cited or linked in any result (same as last week).

- "which personal ai agent should i use": agentunfolded.com, atomicagent.io, top5apps.ai, hokai.io, tldl.io. Not cited.
- "openai dots vs claude duet": ankitaglawe.com, benchlm.ai, astradot.org, nikhilshukla.dev, blog.images.cv. Not cited.
- "best personal ai agent 2026": followagents.com, aidedex.com, heybento.ai, agentsai.fyi, hokai.io. Not cited.
- "grok bot vs chatgpt dots": templytic.com, botagents24.com, gpt.space, uxcontinuum.com, toolradar.com. Not cited.
- "which countries is claude duet available in": i10x.ai, pasqualepillitteri.it, digialps.com, ainanza.com. Not cited.
- Exact-name search for "agent-compare-three.vercel.app" OR "The Personal Agent Guide": simular.ai, ego.app, builder.aws.com, sierra.ai, digitalpeople.online. Not cited.

### Judgment

Unclear (tilting stronger on demand and assistant discovery, still unproven on humans and search standing): X demand jumped 46% to 29.8 posts/day (149 in 5 days) and non-Meta AI assistant/search-bot hits rose 79% (250 to 447) with ExaUser reading /llms-full.txt and kagi.com sending a third search referrer, while raw requests dipped 38% on lower Meta crawling and feedback, outbound clicks, and search citations remain 0.

Change shipped for next week: a sourced "which model runs each personal agent, and can you pick or see it?" question page (/questions/models), addressing the #1 in-scope X demand gap this week (11 posts across 4 of 5 scan days).
