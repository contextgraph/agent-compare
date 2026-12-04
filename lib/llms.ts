import { aliasFacts, columnsFor, identitySlots } from "./columns";
import { displayName, latestCheckedOn, slugFor, agents } from "./data";
import { present, stringLeaves } from "./focus";
import { indexableRoutes } from "./routes";
import { CATEGORY, SITE_NAME, SITE_URL } from "./site";
import type { Agent, Fact } from "./types";

function link(path: string, label: string, detail?: string): string {
  const line = `- [${label}](${SITE_URL}${path})`;
  return detail ? `${line}: ${detail}` : line;
}

function pageTitle(title: string): string {
  const suffix = ` — ${SITE_NAME}`;
  return title.endsWith(suffix) ? title.slice(0, -suffix.length) : title;
}

export function llmsIndex(): string {
  const routes = indexableRoutes();
  const section = (kind: "question" | "agent" | "vs") =>
    routes.filter((route) => route.kind === kind).map((route) => link(route.path, pageTitle(route.title)));
  const lines = [
    `# ${SITE_NAME}`,
    "",
    `> sourced comparison for people and agents choosing a personal AI agent. every claim has a source and a checked-on date. no rankings. no paid placement.`,
    "",
    `${SITE_NAME} is for a person choosing among ${CATEGORY}, and for an agent making that choice for them. the pages and the JSON below are generated from the same dataset.`,
    "",
    `last checked ${latestCheckedOn()}.`,
    "",
    "## questions",
    ...section("question"),
    "",
    "## agents",
    ...section("agent"),
    "",
    "## comparisons",
    ...section("vs"),
    "",
    "## data",
    link(
      "/data/agents.json",
      "agents.json",
      "every fact with value, source, and checked_on, plus generated_at and the site URL",
    ),
    link("/llms-full.txt", "llms-full.txt", "full sourced record as text"),
    "",
    "## site",
    link("/", SITE_NAME),
    link("/about", "about"),
    "",
  ];
  return `${lines.join("\n")}\n`;
}

function factBlock(agent: Agent, label: string, fact: Fact, plain?: boolean): string[] {
  const view = plain ? { unverified: fact.value == null, primary: fact.value, rest: null, related: null, relatedLabel: null } : present(agent, fact);
  const lines = [`### ${label}`];
  if (view.unverified) lines.push("unverified");
  for (const text of stringLeaves(view.primary)) lines.push(text);
  if (typeof view.primary === "number" || typeof view.primary === "boolean") lines.push(String(view.primary));
  for (const text of stringLeaves(view.rest)) lines.push(text);
  if (view.relatedLabel) {
    lines.push(view.relatedLabel);
    for (const text of stringLeaves(view.related)) lines.push(text);
  }
  if (fact.note) lines.push(`data note: ${fact.note}`);
  if (fact.source) lines.push(`source: ${fact.source}`);
  lines.push(`checked on ${fact.checked_on}`);
  lines.push("");
  return lines;
}

function agentText(agent: Agent): string[] {
  const lines = [`## ${displayName(agent)}`, link(`/agents/${slugFor(agent)}`, displayName(agent)), ""];
  for (const slot of identitySlots(agent)) lines.push(...factBlock(agent, slot.label, slot.fact, slot.plain));
  const aliases = aliasFacts(agent);
  if (aliases.length) {
    lines.push("### also called", "");
    aliases.forEach((fact, index) => lines.push(...factBlock(agent, `alias ${index + 1}`, fact, true)));
  }
  for (const column of columnsFor()) {
    for (const slot of column.slots(agent)) lines.push(...factBlock(agent, slot.label, slot.fact, slot.plain));
  }
  return lines;
}

export function llmsFull(): string {
  const lines = [
    `# ${SITE_NAME}`,
    "",
    "full sourced record. a line without a source is not a claim. unverified means the dataset has no value for that product.",
    "",
    `machine-readable JSON: ${SITE_URL}/data/agents.json`,
    "",
    ...agents.flatMap((agent) => agentText(agent)),
  ];
  return `${lines.join("\n")}\n`;
}
