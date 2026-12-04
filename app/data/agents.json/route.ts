import { publicDataset } from "../../../lib/export";

export const dynamic = "force-static";

const body = `${JSON.stringify(publicDataset(), null, 2)}\n`;

export function GET() {
  return new Response(body, {
    headers: { "Content-Type": "application/json; charset=utf-8" },
  });
}
