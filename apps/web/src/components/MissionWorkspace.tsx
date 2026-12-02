"use client";
import { useMission } from "@/lib/mission-state";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";

export function MissionWorkspace({ bay }: { bay: string }) {
  const { trace, status, reload } = useMission();
  if (status === "loading") return <p role="status">loading recorded mission…</p>;
  if (!trace || status === "error") return <div role="status"><p>mission data unavailable · no actions are enabled</p><Button variant="outline" size="sm" onClick={reload}>retry data connection</Button></div>;
  const report = trace.reports[0];
  return <section aria-label={`${bay} mission data`} className="mission-workspace-data">
    <Badge variant="outline">{trace.mission.is_simulated ? "simulated mission history" : "recorded mission"}</Badge>
    <p>{trace.mission.mission_key} · {trace.mission.status}</p>
    {(bay === "research" || bay === "bridge") && <>
      <h2>evidence and provenance</h2>
      {trace.sources.length ? <ul>{trace.sources.map((source,index) => <li key={index}><strong>{source.title}</strong> · {source.provider} · recorded freshness: {source.freshness_status}<br /><small>retrieved: {source.retrieved_at ?? "not recorded"} · published: {source.published_at ?? "not recorded"}</small></li>)}</ul> : <p>no sources recorded</p>}
      <p>{trace.normalized_facts.length} normalized facts · {trace.agent_runs.length} recorded agent runs</p>
      <dl>{trace.normalized_facts.map(fact => <div key={fact.fact_key}><dt>{fact.fact_key.replaceAll("_"," ")}</dt><dd>{fact.value_text ?? "no text value recorded"}</dd></div>)}</dl>
    </>}
    {(bay === "analysis" || bay === "bridge") && <>
      <h2>analysis record</h2><p>{report?.outcome ?? "no report recorded"} · score {report?.score ?? "unavailable"} · confidence {report?.confidence == null ? "unavailable" : `${Math.round(report.confidence*100)}%`}</p>
      <p>{report?.executive_summary ?? "no analysis summary available"}</p>
      <ul>{trace.agent_runs.map((run,index) => <li key={index}>{run.agent_type} · recorded status: {run.status} · provider: {run.model_provider ?? "not recorded"}</li>)}</ul>
    </>}
    {(bay === "portfolio" || bay === "bridge") && <>
      <h2>paper decision and audit</h2><p>{trace.signals[0]?.action ?? "no signal recorded"} · {trace.paper_orders.length} recorded paper orders</p>
      <p>{trace.signals[0]?.rationale ?? "no decision rationale recorded"}</p>
      <p>approval: {trace.approvals[0]?.status ?? "not recorded"} · {trace.events.length} audit events</p>
      <ul>{trace.events.map((event,index) => <li key={index}>{event.event_type} · {event.occurred_at}</li>)}</ul>
      <p>live execution disabled · risk limits are not editable in this view</p>
    </>}
    <Button variant="ghost" size="sm" onClick={reload}>refresh recorded data</Button>
  </section>;
}
