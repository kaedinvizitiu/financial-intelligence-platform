import { NextResponse } from "next/server";

export async function GET() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY;
  const headers = { "Cache-Control": "no-store" };
  if (!url || !key) return NextResponse.json({ error: "Mission service is not configured." }, { status: 503, headers });
  const read = async (table: string, filter: string, select: string) => {
    const response = await fetch(`${url.replace(/\/$/, "")}/rest/v1/${table}?${filter}&select=${select}`, {
      headers: { apikey: key, Authorization: `Bearer ${key}` }, cache: "no-store", signal: AbortSignal.timeout(10000),
    });
    if (!response.ok) throw new Error("Mission service unavailable");
    const rows = await response.json();
    if (!Array.isArray(rows)) throw new Error("Invalid mission response");
    return rows;
  };
  try {
    const missions = await read("research_missions", "mission_key=eq.fixture-amd-2026-11-12", "id,mission_key,status,is_simulated");
    if (!missions.length) return NextResponse.json({ error: "Mission not found." }, { status: 404, headers });
    const filter = `mission_id=eq.${encodeURIComponent(missions[0].id)}`;
    const fields: Record<string,string> = {
      sources: "title,provider,freshness_status,published_at,retrieved_at,url",
      normalized_facts: "fact_key,value_text", agent_runs: "agent_type,status,model_provider",
      reports: "outcome,score,confidence,executive_summary", signals: "action,rationale",
      approvals: "status,approval_type,reason", paper_orders: "id", events: "event_type,occurred_at",
    };
    const related = Object.fromEntries(await Promise.all(Object.entries(fields).map(async ([table,select]) => [table,await read(table,filter,select)])));
    const mission = { mission_key: missions[0].mission_key, status: missions[0].status, is_simulated: missions[0].is_simulated };
    return NextResponse.json({ mission, ...related }, { headers });
  } catch {
    return NextResponse.json({ error: "Mission service unavailable. No trading actions are enabled." }, { status: 503, headers });
  }
}
