import { columnById } from "./columns";
import { agents } from "./data";
import type { Agent } from "./types";

export type Question = {
  slug: string;
  title: string;
  columnIds: string[];
};

const QUESTIONS: Question[] = [
  {
    slug: "schedule-while-away",
    title: "which personal agents can run on a schedule while you're away?",
    columnIds: ["schedule_or_away"],
  },
  {
    slug: "ask-before-sending-or-spending",
    title: "which personal agents ask before sending email or spending money?",
    columnIds: ["approvals", "accounts_apps.payments"],
  },
  {
    slug: "training-and-retention",
    title: "which personal agents train on your data, and how long do they keep it?",
    columnIds: ["privacy.training_on_your_data", "privacy.retention"],
  },
  {
    slug: "cost",
    title: "how much do personal agents cost?",
    columnIds: ["price"],
  },
  {
    slug: "growth",
    title: "how many people use each personal agent?",
    columnIds: ["usage"],
  },
  {
    slug: "use-cases",
    title: "what is each personal agent for, day to day?",
    columnIds: ["use_cases"],
  },
  {
    slug: "availability",
    title: "which countries and plans can use each agent today?",
    columnIds: ["availability"],
  },
  {
    slug: "limits",
    title: "how much usage do you get per plan, and what happens when you hit the limit?",
    columnIds: ["usage_limits"],
  },
  {
    slug: "models",
    title: "which model runs each personal agent, and can you pick or see it?",
    columnIds: ["model"],
  },
  {
    slug: "email-and-calendar",
    title: "which personal agents can act in email and calendar?",
    columnIds: ["accounts_apps.email", "accounts_apps.calendar"],
  },
  {
    slug: "memory",
    title: "which personal agents have memory?",
    columnIds: ["memory"],
  },
  {
    slug: "where-they-run",
    title: "where do personal agents run?",
    columnIds: ["where_it_runs"],
  },
];

export function questionsFor(list: Agent[] = agents): Question[] {
  return QUESTIONS.map((question) => ({
    ...question,
    columnIds: question.columnIds.filter((id) => columnById(id, list)),
  })).filter((question) => question.columnIds.length > 0);
}
