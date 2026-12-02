"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";

export type MissionTrace = {
  mission: { mission_key: string; status: string; is_simulated: boolean };
  sources: Array<{ title: string; provider: string; freshness_status: string; published_at?: string; retrieved_at?: string; url?: string }>;
  normalized_facts: Array<{ fact_key: string; value_text: string | null }>;
  agent_runs: Array<{ agent_type: string; status: string; model_provider: string | null }>;
  reports: Array<{ outcome: string; score: number | null; confidence: number | null; executive_summary: string }>;
  signals: Array<{ action: string; rationale: string | null }>;
  approvals: Array<{ status: string; approval_type: string; reason: string | null }>;
  paper_orders: Array<{ id: string }>;
  events: Array<{ event_type: string; occurred_at: string }>;
};
type MissionState = { trace: MissionTrace | null; status: "loading" | "ready" | "error"; reload: () => void };
const Context = createContext<MissionState | null>(null);
export function MissionProvider({ children }: { children: React.ReactNode }) {
  const [trace, setTrace] = useState<MissionTrace | null>(null);
  const [status, setStatus] = useState<MissionState["status"]>("loading");
  const [revision, setRevision] = useState(0);
  const reload = useCallback(() => { setStatus("loading"); setRevision(value => value + 1); }, []);
  useEffect(() => {
    const controller = new AbortController();
    let active = true;
    fetch("/api/mission", { signal: controller.signal }).then(response => {
      if (!response.ok) throw new Error("Mission unavailable");
      return response.json() as Promise<MissionTrace>;
    }).then(data => { if(active) { setTrace(data); setStatus("ready"); } })
      .catch(() => { if(active) { setTrace(null); setStatus("error"); } });
    return () => { active = false; controller.abort(); };
  }, [revision]);
  return <Context.Provider value={{ trace, status, reload }}>{children}</Context.Provider>;
}
export function useMission() {
  const state = useContext(Context);
  if (!state) throw new Error("MissionProvider missing");
  return state;
}
