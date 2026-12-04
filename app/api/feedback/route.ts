import { NextResponse } from "next/server";
import { interpretSignal } from "../../../lib/signals";

export async function POST(request: Request) {
  let input: unknown;
  try {
    input = await request.json();
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
  const result = interpretSignal(input);
  if (!result.ok) {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
  console.log(JSON.stringify(result.event));
  return NextResponse.json({ ok: true }, { status: 200, headers: { "Cache-Control": "no-store" } });
}
