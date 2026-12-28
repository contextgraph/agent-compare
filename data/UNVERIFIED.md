# Unverified fields and scope notes

Checked on: 2026-11-23. Every claim in `agents.json` is either sourced from an official vendor page fetched that day, or recorded as `value: null` with an `unverified:` note. A 23 November 2026 refresh re-fetched the cited source pages. Values changed only where a fetched official page stated a new figure. Claims that still matched had `checked_on` set to 2026-11-23.

A 3 December 2026 pass re-fetched the 2 December 2026 dots announcement, the getting-started article, and the ChatGPT release notes. OpenAI dots plan inclusion, regions, and the Plus daily-limit wording were updated from those pages. Other agents were not changed. Enterprise dot prices of $50, $200, and $500 per full paid month were not restated on the pages fetched that day and remain from the Enterprise pricing article read on 23 November 2026.

A later pass the same day updated official product names and added sourced facts for OpenAI dots and Anthropic Claude Duet. Leftover limits and privacy text that were sourced only from the retired ChatGPT agent help article were removed from confirmed fields (see OpenAI section below). Each row now has a sourced `aliases` array.

No coding-agent dataset was written in this pass. `/workspace/agent-compare/data/_old-coding/` was created and is empty.

## Usage and growth, checked 2026-12-02

Checked on 2026-12-02. Each usage figure in `agents.json` is taken from the cited page. No count was estimated to fill a gap. Where two sources name different numbers for the same month, both are stored.

- OpenAI dots: no public figure for dots. OpenAI's DevDay 2026 recap states a collective 1.2B weekly users for ChatGPT and does not state a dots count. Similarweb and Sensor Tower figures on this row are for the ChatGPT app, not dots.
- Claude Duet: no public figure for Duet. Anthropic's Form S-1/A filed 17 November 2026 does not state an active-user count for Claude. Similarweb's May 2026 Claude app figure (103.9 million worldwide monthly active users) and Sensor Tower's May 2026 figure (245 million monthly users) disagree. Both are for the Claude app, not Duet. Business Standard's write-up of the Sensor Tower figure uses both "25 markets" and "worldwide."
- Tasks in Gemini: no public figure for Tasks. Google's 11 August 2026 post says the Gemini app surpassed 1 billion monthly users. The 28 October 2026 CEO remarks say the Gemini app is now at one billion users and do not say monthly. The wording differs, so both are stored. Sensor Tower's May 2026 figure is for the Gemini app.
- Grok Bot: SpaceX stated 800,000 paid weekly users on the 20 October 2026 earnings call. No Similarweb or Sensor Tower figure was found for Grok Bot itself. The Form S-1 figure of approximately 117 million MAUs is Grok AI features as of 31 March 2026. Similarweb's October 2026 figure is the Grok app. Those measure different things, so they are not treated as a disagreement.
- Meta Muse: the earnings-call setup count and daily-use share are stored, as is an Evercore ISI daily-active estimate reported by Yahoo Finance. TechCrunch said the call confirmed an earlier Sensor Tower estimate but did not print Sensor Tower's number, so that estimate is not stored. In the same transcript, the CFO says shopping is used by over 25% of Muse weekly actives. That is a share of weekly actives, not a headcount, and no weekly-active total is stated, so it is not stored as a user count.

## Meta AI vs Muse, and Microsoft Copilot

Official Meta pages fetched today describe **Muse** as “your personal AI agent” that can connect to email and calendar, send email with approval, browse the web, and make purchases with confirmation (`muse.ai` help/privacy pages listed in `agents.json`).

This dataset therefore includes **Meta Muse**, not a separate Meta AI chatbot row. The general Meta AI assistant (for example on meta.ai, WhatsApp, Instagram, or Facebook) was not documented on the pages fetched today as a product that acts across a person’s email, calendar, and browser. Those acting features are documented for Muse.

Because Meta official pages do show a personal agent that can act across email, calendar, and browser, **Microsoft Copilot (Actions / Cowork / Tasks) was not added as an alternate**. Official Microsoft support pages for Copilot Cowork, Copilot Tasks, and Copilot Actions in Edge were located in search but were not used to build a comparison row.

## Unverified or incomplete fields (also marked in agents.json)

### OpenAI ChatGPT (Work and dots)
- ChatGPT Go dollar price: the Go help article points to chatgpt.com/pricing, but the fetched pricing page did not expose a Go dollar amount.
- ChatGPT Business / Enterprise per-seat dollar prices: not visible in the fetched pricing-page text.
- Exact current ChatGPT Work usage quotas (messages/tasks per plan): the Work help page says Work follows the Codex usage structure but does not publish a simple quota table. Pages fetched on 2026-12-03 say dots are included with Plus, Pro, and Business with temporarily extended usage, and that Work or Codex tasks a dot starts still count toward the plan allowance. The getting-started article says OpenAI has temporarily raised the daily limit on how much work a Plus dot can do, and that the limit may go down. It does not publish a number for that limit. Those pages do not restate an earlier sentence that conversations with a dot do not count toward ChatGPT usage limits.
- The 40/400 monthly message limits (Plus 40, Pro 400, Business/Enterprise 40, or 30 credits/message on flexible pricing) still appear on the retired ChatGPT agent help page after that page states “ChatGPT agent is no longer available.” Those numbers were removed from confirmed `usage_limits` in the 20 Nov 2026 name-check update and should not be treated as current Work or dots quotas.
- Work-specific first-party Calendar connector / calendar write actions: still not clearly documented on Work, cloud-browser, or scheduled-task pages. Dots help does officially give a “review your calendar each morning” example; that is now recorded under `accounts_apps.calendar` as a dots fact only.
- Work-specific screenshot retention, 90-day deletion after a chat is deleted, and “agent-mode session” training language appeared only on the retired ChatGPT agent help page and were removed from confirmed privacy fields. Current dots privacy help covers dots context, encryption, and the “Improve the model for everyone” control; it does not restate a 90-day window.
- Enterprise dot prices are now sourced from a full fetch of the Enterprise dots pricing article: $50 per Standard dot, $200 per Advanced dot, and $500 per Expert dot for a full paid month, with no fee through 13 January 2027 and billing from 14 January 2027. ChatGPT Business and Enterprise per-seat dollar prices are still not on the fetched pricing pages.
- Free/Go overage or credit rates for Work: not found.
- Whether dots texting is generally available: the getting-started article fetched on 2026-12-03 says texting is available in beta to a limited number of Pro users in the US, Canada, and Mexico, needs iMessage or RCS, and is not available on Plus or in Business or Enterprise workspaces. The 29 September 2026 introducing-dots post had said “texting coming soon.” General availability beyond that beta is not stated.

### Anthropic Claude (Cowork and Claude Duet)
- Enterprise seat price is now on the pricing page: US$20 per seat per month, billed annually, 20-seat minimum, plus usage at API rates. A published volume-discount schedule is still not on that page. The Enterprise help article states the same seat price for self-serve and sales-assisted plans, with a 50-seat sales-assisted minimum.
- Exact credit-pack prices for usage credits / Fable credits: not extracted from the fetched pricing page.
- Cowork / Claude in Chrome / computer use: a first-party payments or checkout integration is still not clearly documented for those surfaces. Computer-use help says Claude is trained to avoid typing card numbers and to check before submitting forms.
- Claude Duet payments (Link and Shop Pay, one-time cards, ask-before-purchase) are now sourced from official Duet help and the Duet safety article. Itemized fees, regional availability of Link or Shop Pay, and any Cowork equivalent remain unverified.
- Full account-level retention periods beyond the 30-day Cowork-task deletion window: not fully specified on the pages fetched today. Official Duet safety pages say deleting the account wipes everything Duet has stored, and that memory can be reset in settings, but they do not state a numeric backend retention window comparable to Cowork’s 30-day task deletion period.
- A separate Duet-specific model-training opt-in rule was not stated on the Duet safety article; consumer Claude training controls are used instead.
- Claude Duet help, re-fetched on 2026-12-11, still states Personal Finance is not available in Duet. That limit stays in the relevant column. The same article no longer says you cannot watch or take over Duet’s cloud browser. It now says you can take control of the browser. The 10 December 2026 announcement says you can watch its browser, take over at any time, and hand it back. Those updated facts are recorded in the browser column. A broader inventory of unavailable Claude features in Duet was not built.
- Re-check on 2026-12-11 of https://support.claude.com/en/articles/17631495-get-started-with-claude-duet and https://claude.com/product/claude-duet: neither page still describes Claude Duet as a research preview or a waitlist. The help article says it is available on Pro, Max, Ultra, and Team plans in 153 countries, and the product page says it is included with those plans and available in more than 150 countries. The earlier preview limit-reset counts (Pro: three; Max and Ultra: one) are no longer on the help article, so they were removed from the confirmed usage text. The article still says unused preview limit resets expire on 15 December 2026, without restating how many each plan received. Link and Shop Pay remain stated as Pro, Max, and Ultra in the US only; availability outside the US was not newly documented. A numeric backend retention window for Duet is still not stated.

### Google Gemini Tasks
- AI credit pack prices: mechanism is stated; pack amounts are not listed on the subscriptions page. Plus ($4.99/month) and Pro ($19.99/month) are now sourced from that US page. The page also shows a Black Friday banner ("Save up to 50% on select Google AI plans") and does not replace those card prices with a discounted amount.
- Numeric per-task costs: not published; only compute-based limits, a 15 concurrent-task cap, and 5-hour / weekly refresh language.
- Superseded on 2026-12-15: a still-separate product named the Gemini agent now exists. See the 2026-12-15 section. The 20 Nov 2026 fetch of `support.google.com/gemini/answer/16596215?hl=en` did return the Tasks article, and that same URL still returned the Tasks article on 2026-12-15. The new agent has its own help article, `answer/19051148`.

### xAI Grok Bot
- Absolute size of the base weekly usage pool (tokens or hours): not published; only multipliers (Premium 4x, Super 15x, Ultra 50x vs Plus) plus top-ups. The Ultra card on x.ai/pricing fetched 23 November 2026 states $200/month and 50x, and does not include the earlier "earliest access" wording; that wording is marked unverified on the Ultra included fact.
- Enterprise and legacy SuperGrok / X Premium+ / Grok Business prices: not fetched as a complete current table.
- Backend retention period after account deletion: follows Cursor terms; a specific day count was not stated on the Grok Bot pages fetched today.
- A complete official inventory of every connectable app: not fully extracted from the long computer-and-apps doc (Gmail, Outlook, Calendar, Slack, Notion, wallets, and others are documented).

### Meta Muse
- Numeric free-plan token allowance: the subscriptions article confirms a refreshable free usage limit but does not state the number.
- Additional Muse token pack prices: the mechanism is documented; pack dollar amounts were not listed in the extracted text.
- Dedicated “runs while you are away / app closed” help article: scheduled tasks are confirmed as a stored-data category in the Muse Privacy Policy, but a full unattended-execution guide was not fetched today.
- ai.meta.com/muse/ and ai.meta.com/muse/productivity/ returned no extractable body when fetched; muse.ai and Meta Help Center pages were used instead.
- Server-side retention period after account deletion: not stated on the pages fetched today.

## Re-check on 2026-12-07

Fetched source pages were compared with the stored claims. Where the page still supported the claim, `checked_on` was set to 2026-12-07. Where the page said something different, the value was updated and dated in `changelog.json`. These items were not updated:

- Business Standard's 17 June 2026 Sensor Tower write-up returned HTTP 403 on 2026-12-07. The three usage facts sourced to that URL (ChatGPT 1.11 billion, Claude 245 million, Gemini 662 million, all as of May 2026) were left as stored and their `checked_on` dates were not moved.
- The Operator alias still points at `https://help.openai.com/en/articles/11752874-chatgpt-agent`. That URL now redirects to the ChatGPT Work and Codex article, which says ChatGPT agent mode is no longer available and does not mention Operator. The stored Operator sentence was left in place and its `checked_on` was not moved.
- Enterprise dot prices of $50, $200, and $500 per full paid month were on the Enterprise dots pricing article on 23 November 2026. The same article, fetched on 2026-12-07, states no fee through 13 January 2027 and billing from 14 January 2027, and it does not publish those dollar amounts. They were removed from the confirmed values. Getting-started help now says eligible Enterprise workspaces pay through flat rates mapped to the type of work, without a dollar amount.
- The US Google AI subscriptions page fetched on 2026-12-07 does not say Ultra has "first access to advanced features like Tasks in Gemini (in select countries)." The comparison table lists Tasks in Gemini on Free through Ultra. That sentence was replaced.
- The docs pricing table labels Plus included usage "Base." The marketing pricing table at x.ai/pricing labels that Plus column "Basic." The stored Plus fact keeps Base, from the docs page, and the note records the other label.
- No primary OpenAI source for a count of dots running was added. A figure of about 1 million dots was not entered.
- Null-price fields (ChatGPT Go, ChatGPT Business and Enterprise seat price, Claude Free overage, Grok Bot Enterprise price and overage) were still not on the fetched pages. Their `checked_on` dates were not moved.

## Pages that were thin, redirected, or incomplete
- `https://chatgpt.com/pricing/` rendered plan names and feature comparison but Go, Business, and Enterprise dollar amounts were still missing from the page (Plus $20 and Pro $100/$200/$500 remain confirmed from official help articles). `https://openai.com/business/pricing/` also omits a Business per-seat dollar amount and lists Enterprise as custom pricing. A plain HTTP fetch of `https://x.ai/pricing` returned HTTP 403; a second fetch returned the plan cards, and those prices matched the docs page.
- `https://ai.meta.com/muse/` returned empty extractable content.
- `https://support.google.com/gemini/answer/16596215` (older “Use Gemini Agent” URL) returned the Tasks in Gemini article (`answer/17094507`). On 2026-12-15 that URL still returned the Tasks article. The new Gemini agent is documented at `answer/19051148`.
- Some long official docs (Claude computer use, Claude Cowork, Gemini Tasks, Gemini Privacy Hub, Grok Bot computer-and-apps, ChatGPT Work, Dots FAQs) were truncated mid-page by the fetcher; facts were taken only from text actually retrieved, with remaining mid-page details left unverified where not visible.

## Re-check on 2026-12-14

Fetched source pages were compared with the stored claims. Where the page still supported the claim, `checked_on` was set to 2026-12-14. Where the page said something different, the value was updated and dated in `changelog.json`. These items were not updated:

- SpaceX Form S-1 (`https://www.sec.gov/Archives/edgar/data/1181412/000162828026036936/spaceexplorationtechnologi.htm`) and Anthropic Form S-1/A (`https://www.sec.gov/Archives/edgar/data/2130357/000162828026074338/anthropicpbc-sx1ax3.htm`) returned HTTP 403. The usage facts sourced to those URLs (about 117 million Grok AI-feature MAUs; about 40 million Anthropic customers under $100,000 of trailing revenue) were left as stored and their `checked_on` dates were not moved.
- Both FourWeekMBA articles returned HTTP 403: the Similarweb October 2026 Grok app figure and the J.P. Morgan / Sensor Tower Muse download figure. Those `checked_on` dates were not moved.
- The Operator alias still points at `https://help.openai.com/en/articles/11752874-chatgpt-agent`, which redirects to the ChatGPT Work and Codex article. That article says ChatGPT agent mode is no longer available and does not mention Operator. The stored Operator sentence was left in place and its `checked_on` was not moved.
- `https://support.claude.com/en/articles/12138966-release-notes` redirected to `https://claude.com/changelog`. The fetched changelog index lists the 10 December 2026 Duet entry and does not show the previously recorded 21 October 2026 date. That date was not treated as re-confirmed.
- `https://ai.meta.com/muse/` returned HTTP 400. It is not the source of a stored value.
- Null-price fields (ChatGPT Go, ChatGPT Business and Enterprise seat price, Claude Free overage, Grok Bot Enterprise price and overage) were still not on the fetched pages. Their `checked_on` dates were not moved.
- X posts on 2026-12-14 saying Claude Duet is already on by default for Team were not used. Help and the 10 December changelog still say Team plans turn it on 17 December 2026, with an owner able to turn it on sooner or keep it off, and with some organizations (network egress off, or trusted devices on) not turned on automatically.
- X posts on 2026-12-11 saying Tasks in Gemini became free in about 190 countries match the Gemini productivity page already stored on 2026-12-07. That page still says free of charge, 18 and older, 190 countries and territories, excluding the EEA, Switzerland, the UK, and Nigeria. The Tasks help article still does not publish the count 190 or a named country list. No further value change.
- No new company-reported user, subscriber, or download count published since 2026-12-07 was added. Meta's 3 December 2026 Muse Charm post says "millions of people already use Muse," which is before this window and is not a new count. Meta's 10 December 2026 business post estimates at least 500 million small businesses use Meta's apps. That is not a Muse user count.
- Muse country statements disagree. The subscriptions article publishes no country list. The 10 December 2026 business post names the US, Canada, and a further list that includes the UK, the EU, Switzerland, and others. `https://muse.ai/business` names only the US, Canada, Singapore, Japan, Mexico, and the UK. Both lists are stored.
- Business Standard's 17 June 2026 Sensor Tower write-up, which returned HTTP 403 on 2026-12-07, returned the article on 2026-12-14. The May 2026 figures still match (ChatGPT 1.11 billion across 25 markets, Claude 245 million, Gemini 662 million), and the write-up still uses both a 25-market scope and the word worldwide for Claude. Those `checked_on` dates were moved.

## Re-check on 2026-12-15 (Google agent tab only)

Fetched on 2026-12-15: the 14 December 2026 Google post (https://blog.google/innovation-and-ai/products/gemini-app/new-gemini-agent/), agent help (https://support.google.com/gemini/answer/19051148?hl=en), the Tasks help article (https://support.google.com/gemini/answer/17094507?hl=en), the older help ID (https://support.google.com/gemini/answer/16596215?hl=en), the productivity page (https://gemini.google/overview/productivity/), and the limits page (https://support.google.com/gemini/answer/16275805?hl=en). A search for a Gemini Apps release-notes article for this rollout did not find one. The Spark "what's new" article (https://support.google.com/gemini/answer/17171264) does not mention the 14 December 2026 agent. Eligibility (18 or over, personal Google Account, not work, school, or supervised, History on, tasks in Gemini on, Google Workspace through Personal Intelligence) is taken from the agent help article.

Not updated, because those pages were not re-fetched on 2026-12-15:

- Google AI subscription card prices, model names, and the Tasks in Gemini access row on https://gemini.google/subscriptions/.
- The Privacy Hub wording "formerly known as Spark." The Tasks help FAQ still says Spark was renamed to Task.
- Chrome auto browse "US and India" and the older "Text with Gemini starting in the U.S." clause on the platforms fact.
- Company-reported and third-party Gemini app user counts. The 14 December 2026 post does not give a user count for the new Gemini agent, and none was added.
- The limits-table checkmarks were read from image alt text. The page text extraction did not show the marks. No other feature row was re-recorded.

## Re-check on 2026-12-21

Fetched source pages were compared with the stored claims. Where the page still supported the claim, `checked_on` was set to 2026-12-21. Where the page said something different, the value was updated and dated in `changelog.json`. These items were not updated:

- The Operator alias still points at `https://help.openai.com/en/articles/11752874-chatgpt-agent`. That URL now opens the ChatGPT Work and Codex article, which says ChatGPT agent mode is no longer available and does not mention Operator. The stored Operator sentence was left in place and its `checked_on` was not moved.
- Null-price and null-overage fields that were still unpublished (ChatGPT Free and Go overage, Claude Free overage, Grok Bot Enterprise price and overage) were left as stored. Their `checked_on` dates were not moved.
- ChatGPT Go is now listed at $8/month on https://chatgpt.com/pricing/, so that previously null price was filled in. ChatGPT Business seat prices are now on https://openai.com/business/pricing/ (Standard $20/$25, Premium $100/$125). Enterprise remains custom.
- Meta's 18 December 2026 Interests post says ads personalization from Interests will begin no earlier than March 31, without a year. The stored year 2027 is the next March 31 after that post.
- The Hindu BusinessLine India launch report is a third-party write-up. Meta's subscriptions Help Center still says Muse is in limited testing and does not name India. Both statements are stored.
- Claude Duet help, checked on 2026-12-21, still says Team plans turn Duet on 17 December 2026 and that an owner must turn it on for the organization. That wording was kept.
- The US Google AI subscriptions cards now name Gemini Helium, Gemini Neon, and Gemini Carbon. The FAQ on the same page still names Gemini 4 Hydrogen, Gemini 4 Neon, and Gemini 4 Carbon. Both wordings are stored.
- No new official agent-specific user count was published this week. Third-party estimates found in search were not added.
- Muse Free still has no published numeric token amount. Grok Bot still publishes multipliers, not an absolute base-pool size.

## Re-check on 2026-12-28

Fetched source pages were compared with the stored claims. Where the page still supported the claim, `checked_on` was set to 2026-12-28. Where the page said something different, the value was updated and dated in `changelog.json`. These items were not updated:

- The Operator alias still points at `https://help.openai.com/en/articles/11752874-chatgpt-agent`. That URL now opens the ChatGPT Work and Codex article, which says ChatGPT agent mode is no longer available and does not mention Operator. The stored Operator sentence was left in place and its `checked_on` was not moved.
- Null-price and null-overage fields that were still unpublished (ChatGPT Free and Go overage, Claude Free overage, Grok Bot Enterprise price and overage) were left as stored. Their `checked_on` dates were not moved.
- Claude Duet help, checked on 2026-12-28, now says Pro, Max, and Ultra plans can choose a model and effort level in Settings, and that Team and Enterprise plans can choose them if organization settings allow it. The product page says Claude Duet runs on Claude Opus by default, with no version number. The 10 December 2026 waitlist article still says Opus 5.5. The pricing page lists Opus 5.6 and Sonnet 5.6 and lists Opus 5.5 under Legacy models. No official page stated that Duet's default moved to 5.6.
- The holiday usage promotion page does not name Claude Duet. Duet shares the plan's limits, so the promotion is recorded on the usage-limits fact with that note.
- Grok Bot docs last updated 13 to 16 December 2026 do not list iMessage, the doubled weekly limits, or the 23 December phone-call geography. Those claims are stored from the official @bot posts, with 9to5Mac as a second source for iMessage.
- The Grok Bot Super included text previously said 4x included usage versus Plus. Pricing docs say Super is 15x. That stored typo was corrected.
- Meta does not publish the current model running the Muse app. The Hindu BusinessLine sentence that Maximum gives access to a more capable model is stored as third-party.
- No official OpenAI page states that you can pick or see the model a dot uses. The model picker documented for ChatGPT and Work is not described for dots.
