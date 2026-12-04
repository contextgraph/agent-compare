import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import robots from "../app/robots";
import sitemap from "../app/sitemap";
import { columnBullets } from "../lib/bullets";
import { aliasFacts, columnsFor, identitySlots, renderedFacts } from "../lib/columns";
import { agents, changelog, isFact, latestCheckedOn, walkFacts, displayName, slugFor } from "../lib/data";
import { publicDataset } from "../lib/export";
import { present, stringLeaves } from "../lib/focus";
import { faqPage, softwareApplication, websiteNode } from "../lib/jsonld";
import { allLeadEntries, leadFor } from "../lib/leads";
import { llmsIndex } from "../lib/llms";
import { indexableRoutes, pairsFor, questions, shouldIndex } from "../lib/routes";
import { interpretSignal } from "../lib/signals";
import { KEEPER_NOTE, SITE_URL } from "../lib/site";
import type { Fact } from "../lib/types";

const errors: string[] = [];
const fail = (message: string) => errors.push(message);

function words(value: string): string[] {
  return value
    .toLowerCase()
    .split(/\s+/)
    .map((word) => word.replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, ""))
    .filter(Boolean);
}

function assertShape(fact: Fact, where: string) {
  if (typeof fact.checked_on !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(fact.checked_on)) {
    fail(`${where} missing checked_on`);
  }
  if (fact.note != null && typeof fact.note !== "string") fail(`${where} note is not a string`);
  if (fact.value == null) return;
  if (typeof fact.source !== "string" || !/^https:\/\/\S+$/.test(fact.source)) {
    fail(`${where} has a value without an https source`);
  }
}

for (const agent of agents) {
  if (!agent.id) fail("agent missing id");
  const walked = walkFacts(agent, agent.id);
  for (const item of walked) assertShape(item.fact, item.path);
  const rendered = new Set(renderedFacts(agent));
  for (const item of walked) {
    if (!rendered.has(item.fact)) fail(`unmapped fact ${item.path}`);
  }
  for (const fact of rendered) {
    if (fact.value == null) continue;
    if (typeof fact.source !== "string" || !fact.source || !/^\d{4}-\d{2}-\d{2}$/.test(fact.checked_on)) {
      fail(`rendered fact for ${agent.id} lacks source or checked_on`);
    }
  }
  if (!Array.isArray(agent.aliases)) fail(`${agent.id} aliases must be an array`);
  for (const [index, alias] of aliasFacts(agent).entries()) {
    if (alias.value == null || typeof alias.source !== "string") {
      fail(`${agent.id} alias ${index} is missing a sourced value`);
    }
  }
  for (const slot of identitySlots(agent)) {
    const view = slot.plain ? null : present(agent, slot.fact);
    if (!view || typeof slot.fact.value !== "string") continue;
    for (const excerpt of view.excerpts) {
      if (!slot.fact.value.includes(excerpt)) fail(`excerpt not in ${agent.id} ${slot.label}: ${excerpt.slice(0, 80)}`);
    }
  }
  for (const fact of rendered) {
    if (!focusApplies(agent) || typeof fact.value !== "string") continue;
    const view = present(agent, fact);
    const leaves = stringLeaves(fact.value);
    for (const excerpt of view.excerpts) {
      if (!leaves.some((leaf) => leaf.includes(excerpt))) {
        fail(`split excerpt is not a substring for ${agent.id}`);
      }
    }
    const sourceWords = leaves.flatMap(words);
    const shownWords = [...stringLeaves(view.primary), ...stringLeaves(view.related), ...stringLeaves(view.rest)].flatMap(words);
    const bag = [...shownWords];
    for (const word of sourceWords) {
      const index = bag.indexOf(word);
      if (index < 0) {
        fail(`split dropped a word for ${agent.id}: ${word}`);
        break;
      }
      bag.splice(index, 1);
    }
  }
}

function focusApplies(agent: { id: string }) {
  return agent.id === "openai-chatgpt-agent" || agent.id === "anthropic-claude-agent";
}

if (KEEPER_NOTE !== "this site's keeper runs on Grok Bot; its row follows the same sourcing rules as the rest.") {
  fail("keeper note changed");
}

const corpus = JSON.stringify(agents);
const banned = /40\/400|40 messages|400 messages|\bbest\b|\bwinner\b|\bcheapest\b|\branking\b|\baffiliate\b|\brecommend\b/i;

function sentenceCount(text: string): number {
  const stripped = text.replace(/https?:\/\/[^\s)]+/g, "url");
  return stripped.split(/(?<=[.?!])\s+/).filter((part) => part.trim()).length;
}

const seen = new Set<string>();
const skeletons = new Map<string, string>();
for (const entry of allLeadEntries()) {
  if (seen.has(entry.text)) fail(`duplicate lead for ${entry.kind} ${entry.slug}`);
  seen.add(entry.text);
  if (banned.test(entry.text)) fail(`lead has a banned claim: ${entry.kind} ${entry.slug}`);
  const count = sentenceCount(entry.text);
  if (count < 1 || count > 3) fail(`${entry.kind} ${entry.slug} has ${count} sentences`);
  for (const url of entry.text.match(/https?:\/\/[^\s),]+/g) ?? []) {
    if (!corpus.includes(url)) fail(`lead cites a url that is not in the dataset: ${url}`);
  }
  const skeleton = entry.text.toLowerCase().replaceAll(displayName(agents[0]!).toLowerCase(), "{a}");
  void skeleton;
}

const names = agents.flatMap((agent) => [displayName(agent), agent.id, slugFor(agent)]).sort((a, b) => b.length - a.length);
for (const entry of allLeadEntries()) {
  let skeleton = entry.text.toLowerCase();
  for (const name of names) skeleton = skeleton.split(name.toLowerCase()).join("{a}");
  skeleton = skeleton.replace(/\s+/g, " ").trim();
  const previous = skeletons.get(skeleton);
  if (previous) fail(`name-swapped lead: ${previous} and ${entry.kind}:${entry.slug}`);
  skeletons.set(skeleton, `${entry.kind}:${entry.slug}`);
}

for (const pair of pairsFor()) {
  const lead = leadFor("vs", pair.slug);
  if (!lead) fail(`missing vs lead ${pair.slug}`);
  else {
    if (!lead.includes(displayName(pair.a)) || !lead.includes(displayName(pair.b))) {
      fail(`vs lead does not name both products: ${pair.slug}`);
    }
  }
  if (!shouldIndex("vs", pair.slug)) fail(`vs page would be dropped from the sitemap: ${pair.slug}`);
}
for (const question of questions()) {
  if (!leadFor("questions", question.slug)) fail(`missing question lead ${question.slug}`);
  if (!shouldIndex("question", question.slug)) fail(`question page would be dropped from the sitemap: ${question.slug}`);
}
if (shouldIndex("vs", "missing-slug")) fail("missing leads must be excluded from the sitemap");
const indexed = new Set(indexableRoutes().map((route) => route.path));
for (const pair of pairsFor()) {
  const path = `/vs/${pair.slug}`;
  if (leadFor("vs", pair.slug) && !indexed.has(path)) fail(`sitemap missing ${path}`);
  if (!leadFor("vs", pair.slug) && indexed.has(path)) fail(`sitemap includes lead-less ${path}`);
}
if (!indexed.has("/agents/openai-dots") || !indexed.has("/agents/claude-duet") || !indexed.has("/agents/google-tasks-in-gemini")) {
  fail("expected slugs openai-dots, claude-duet, and google-tasks-in-gemini");
}
if (indexed.has("/agents/google-gemini-agent") || [...indexed].some((path) => path.includes("google-gemini-agent"))) {
  fail("old google slug is still indexable");
}
if (indexed.has("/agents/openai-chatgpt-agent") || indexed.has("/agents/anthropic-claude-agent")) {
  fail("old product slugs are still indexable");
}

const source = [
  "app",
  "components",
  "lib",
  "scripts",
].flatMap((dir) => readTree(dir));
const faqAllowed = new Set([
  "scripts/check-facts.ts",
  "lib/jsonld.ts",
  "app/questions/[slug]/page.tsx",
]);
for (const file of source) {
  if (!/\.(ts|tsx)$/.test(file)) continue;
  const text = readFileSync(file, "utf8");
  if (!faqAllowed.has(file) && text.includes("FAQPage")) fail(`${file} uses FAQPage`);
  if (/40\/400|40 messages\/month|400 messages\/month/.test(text)) fail(`${file} hardcodes a retired quota`);
}

if (!latestCheckedOn()) fail("no checked_on dates");

function isDateList(value: string): boolean {
  const parts = value.split(", ");
  return parts.length > 0 && parts.every((part) => /^\d{4}-\d{2}-\d{2}$/.test(part));
}

for (const agent of agents) {
  for (const column of columnsFor()) {
    for (const bullet of columnBullets(agent, column)) {
      if (bullet.unverified) continue;
      if (!bullet.sources.length || !isDateList(bullet.checked_on)) {
        fail(`compact cell missing source or checked_on: ${agent.id} ${column.id}`);
      }
      for (const source of bullet.sources) {
        if (!/^https:\/\/\S+$/.test(source.href) || !corpus.includes(source.href)) {
          fail(`compact source is not in the dataset: ${agent.id} ${column.id} ${source.href}`);
        }
        if (!/^\d{4}-\d{2}-\d{2}$/.test(source.checked_on)) {
          fail(`compact source missing checked_on: ${agent.id} ${column.id}`);
        }
      }
      if (bullet.excerpt) {
        const hay = column
          .slots(agent)
          .map((slot) => (typeof slot.fact.value === "string" ? slot.fact.value : JSON.stringify(slot.fact.value)))
          .join("\n")
          .replace(/\s+/g, " ");
        if (!hay.includes(bullet.excerpt.replace(/\s+/g, " "))) {
          fail(`compact excerpt is not in the fact: ${agent.id} ${column.id}`);
        }
      }
      if (column.id === "price") {
        const plans = JSON.stringify(agent.plans);
        for (const number of bullet.text.match(/\d+(?:\.\d+)?/g) ?? []) {
          if (!plans.includes(number)) fail(`price ${number} is not in ${agent.id} plans`);
        }
      }
    }
  }
}

if (websiteNode()["@type"] !== "WebSite") fail("hub JSON-LD is missing WebSite");
const homeSource = readFileSync("app/page.tsx", "utf8");
const purposeAt = homeSource.indexOf('<p className="lede">{HOME_INTRO}</p>');
const questionsAt = homeSource.indexOf('id="questions"');
const comparisonsAt = homeSource.indexOf('id="comparisons"');
if (!(purposeAt >= 0 && purposeAt < questionsAt && questionsAt < comparisonsAt)) {
  fail("hub must keep the purpose line, then questions, then comparisons");
}
if (/overflow(?:-x|-y)?\s*:\s*(?:auto|scroll)/.test(readFileSync("app/globals.css", "utf8"))) {
  fail("a table must not scroll inside its own box");
}

const llms = llmsIndex();
for (const route of indexableRoutes()) {
  if (route.kind !== "agent" && route.kind !== "question" && route.kind !== "vs") continue;
  if (!llms.includes(`${SITE_URL}${route.path}`)) fail(`llms.txt missing ${route.path}`);
}
if (!llms.includes(`${SITE_URL}/data/agents.json`)) fail("llms.txt missing the JSON export");
if (!llms.toLowerCase().includes("people and agents")) fail("llms.txt does not say who it is for");

const exported = publicDataset("2026-12-04T00:00:00.000Z");
if (exported.generated_at !== "2026-12-04T00:00:00.000Z") fail("export generated_at");
if (exported.site !== SITE_URL) fail("export site url");
if (exported.agents.length !== agents.length) fail("export agent count");
for (const agent of agents) {
  const copy = exported.agents.find((item) => item.id === agent.id);
  if (!copy) {
    fail(`export missing ${agent.id}`);
    continue;
  }
  if (copy.slug !== slugFor(agent) || copy.url !== `${SITE_URL}/agents/${slugFor(agent)}`) {
    fail(`export url for ${agent.id}`);
  }
  const wanted = walkFacts(agent, agent.id);
  const got = new Map(walkFacts(copy, agent.id).map((item) => [item.path, item.fact]));
  if (wanted.length !== got.size) fail(`export fact count for ${agent.id}`);
  for (const item of wanted) {
    const fact = got.get(item.path);
    if (!fact) {
      fail(`export missing ${item.path}`);
      continue;
    }
    if (JSON.stringify(fact.value) !== JSON.stringify(item.fact.value)) fail(`export value ${item.path}`);
    const source = typeof item.fact.source === "string" ? item.fact.source : null;
    if (fact.source !== source) fail(`export source ${item.path}`);
    if (fact.checked_on !== item.fact.checked_on) fail(`export checked_on ${item.path}`);
  }
  const appNode = softwareApplication(agent);
  if (appNode["@type"] !== "SoftwareApplication") fail(`agent JSON-LD ${agent.id}`);
  if ("aggregateRating" in appNode || "review" in appNode) fail(`invented rating on ${agent.id}`);
  const rawOffers = appNode.offers;
  const offers = rawOffers == null ? [] : Array.isArray(rawOffers) ? rawOffers : [rawOffers];
  const plans = JSON.stringify(agent.plans ?? []);
  for (const offer of offers) {
    if (!offer || typeof offer !== "object") {
      fail(`bad offer on ${agent.id}`);
      continue;
    }
    const record = offer as Record<string, unknown>;
    if (record["@type"] !== "Offer") fail(`offer type on ${agent.id}`);
    if (typeof record.price !== "string" || !plans.includes(record.price)) fail(`offer price not sourced on ${agent.id}`);
    if (record.priceCurrency !== "USD") fail(`offer currency on ${agent.id}`);
    if (typeof record.url !== "string" || !plans.includes(record.url)) fail(`offer url not sourced on ${agent.id}`);
  }
}

for (const question of questions()) {
  const lead = leadFor("questions", question.slug);
  if (!lead) continue;
  const node = faqPage(question.title, lead, `/questions/${question.slug}`);
  const main = node.mainEntity;
  const first = Array.isArray(main) ? main[0] : null;
  if (!first || typeof first !== "object") {
    fail(`FAQ missing on ${question.slug}`);
    continue;
  }
  const record = first as { name?: unknown; acceptedAnswer?: { text?: unknown } };
  if (record.name !== question.title || record.acceptedAnswer?.text !== lead) {
    fail(`FAQ answer is not the question lead: ${question.slug}`);
  }
}
if (!readFileSync("app/questions/[slug]/page.tsx", "utf8").includes("faqPage(")) {
  fail("question pages must emit FAQPage JSON-LD");
}
if (!readFileSync("app/agents/[slug]/page.tsx", "utf8").includes("softwareApplication(")) {
  fail("agent pages must emit SoftwareApplication JSON-LD");
}

const robot = robots();
const rules = Array.isArray(robot.rules) ? robot.rules : [robot.rules];
function allowsRoot(allow: string | string[] | undefined): boolean {
  return allow === "/" || (Array.isArray(allow) && allow.includes("/"));
}
const everyone = rules.find((rule) => rule.userAgent === "*");
if (!everyone || !allowsRoot(everyone.allow)) fail("robots.txt must allow every crawler");
const named = rules.flatMap((rule) => (Array.isArray(rule.userAgent) ? rule.userAgent : [rule.userAgent ?? ""]));
for (const bot of ["GPTBot", "ClaudeBot", "Google-Extended", "PerplexityBot"]) {
  if (!named.includes(bot)) fail(`robots.txt does not name ${bot}`);
}
const aiRule = rules.find((rule) => (Array.isArray(rule.userAgent) ? rule.userAgent : [rule.userAgent]).includes("GPTBot"));
if (!aiRule || !allowsRoot(aiRule.allow)) fail("robots.txt must allow AI crawlers");
if (robot.sitemap !== `${SITE_URL}/sitemap.xml`) fail("robots.txt sitemap");

const urls = new Set(sitemap().map((item) => item.url));
for (const route of indexableRoutes()) {
  if (!urls.has(`${SITE_URL}${route.path}`)) fail(`sitemap missing ${route.path}`);
}
for (const path of ["/llms.txt", "/llms-full.txt", "/data/agents.json"]) {
  if (!urls.has(`${SITE_URL}${path}`)) fail(`sitemap missing ${path}`);
}

const stamp = new Date("2026-12-04T00:00:00.000Z");
const yes = interpretSignal({ type: "feedback", path: "/questions/cost", helpful: true }, stamp);
const no = interpretSignal({ type: "feedback", path: "/agents/openai-dots", helpful: false }, stamp);
const outbound = interpretSignal(
  { type: "outbound", path: "/vs/openai-dots-vs-claude-duet", href: "https://chatgpt.com/pricing/" },
  stamp,
);
if (!yes.ok || JSON.stringify(yes.event) !== '{"type":"feedback","path":"/questions/cost","helpful":true,"ts":"2026-12-04T00:00:00.000Z"}') {
  fail("feedback yes log shape");
}
if (!no.ok || no.event.type !== "feedback" || no.event.helpful !== false) fail("feedback no");
if (!outbound.ok || outbound.event.type !== "outbound" || outbound.event.href !== "https://chatgpt.com/pricing/") {
  fail("outbound log shape");
}
const stripped = interpretSignal(
  { type: "feedback", path: "/questions/cost", helpful: true, ip: "203.0.113.5", cookie: "session" },
  stamp,
);
if (!stripped.ok || "ip" in stripped.event || "cookie" in stripped.event) fail("signal kept a personal field");
for (const input of [
  null,
  {},
  { type: "feedback", path: "/questions/cost", helpful: "yes" },
  { type: "feedback", path: "/about", helpful: true },
  { type: "feedback", path: "/questions/missing", helpful: true },
  { type: "outbound", path: "/questions/cost", href: "http://insecure.example/a" },
  { type: "outbound", path: "/questions/cost", href: "javascript:alert(1)" },
  { type: "outbound", path: "/questions/cost", href: SITE_URL },
  { type: "outbound", path: "/nope", href: "https://example.com/" },
]) {
  if (interpretSignal(input, stamp).ok) fail(`signal accepted ${JSON.stringify(input)}`);
}
const feedbackRoute = readFileSync("app/api/feedback/route.ts", "utf8");
if (!feedbackRoute.includes("console.log(JSON.stringify(result.event))")) fail("feedback route must log one JSON line");
if (/headers\.get|x-forwarded-for|request\.ip|cookies\(/.test(feedbackRoute)) {
  fail("feedback route reads an ip or a cookie");
}
for (const file of ["app/questions/[slug]/page.tsx", "app/agents/[slug]/page.tsx", "app/vs/[pair]/page.tsx"]) {
  if (!readFileSync(file, "utf8").includes("<PageSignals")) fail(`${file} missing did-this-help`);
}

const valueLog = readFileSync("data/value-log.md", "utf8").toLowerCase();
for (const part of ["reach", "usefulness", "demand", "standing"]) {
  if (!valueLog.includes(part)) fail(`value log missing ${part}`);
}
if (!valueLog.includes("2026-12-04") || !valueLog.includes("no access")) fail("value log missing the baseline entry");
if (!changelog.some((entry) => entry.date === "2026-12-04" && /llms\.txt/i.test(entry.summary))) {
  fail("changelog missing the 2026-12-04 agent-readable entry");
}

if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}
console.log(`ok: ${agents.length} agents, ${walkFacts({ agents }, "").length} facts, ${indexableRoutes().length} indexable pages`);

function readTree(dir: string): string[] {
  const out: string[] = [];
  for (const entry of readdirSync(dir)) {
    const path = join(dir, entry);
    if (statSync(path).isDirectory()) out.push(...readTree(path));
    else out.push(path);
  }
  return out;
}
