import { isFact, slugFor, agents } from "./data";
import { SITE_URL } from "./site";
import type { Agent, Fact } from "./types";

export type PublicFact = {
  value: unknown;
  source: string | null;
  checked_on: string;
  note?: string;
};

export type PublicAgent = {
  id: string;
  slug: string;
  url: string;
  [key: string]: unknown;
};

export type PublicDataset = {
  generated_at: string;
  site: string;
  agents: PublicAgent[];
};

function publicFact(fact: Fact): PublicFact {
  const out: PublicFact = {
    value: fact.value ?? null,
    source: typeof fact.source === "string" ? fact.source : null,
    checked_on: fact.checked_on,
  };
  if (typeof fact.note === "string" && fact.note) out.note = fact.note;
  return out;
}

function publicNode(node: unknown): unknown {
  if (Array.isArray(node)) return node.map(publicNode);
  if (isFact(node)) return publicFact(node);
  if (node && typeof node === "object") {
    const out: Record<string, unknown> = {};
    for (const [key, value] of Object.entries(node)) out[key] = publicNode(value);
    return out;
  }
  return node;
}

function publicAgent(agent: Agent): PublicAgent {
  const cleaned = publicNode(agent) as Record<string, unknown>;
  const { id, ...rest } = cleaned;
  const slug = slugFor(agent);
  return {
    id: typeof id === "string" ? id : agent.id,
    slug,
    url: `${SITE_URL}/agents/${slug}`,
    ...rest,
  };
}

/** Comparison data for /data/agents.json. Pass generatedAt in tests; the route uses build time. */
export function publicDataset(generatedAt = new Date().toISOString()): PublicDataset {
  return {
    generated_at: generatedAt,
    site: SITE_URL,
    agents: agents.map(publicAgent),
  };
}
