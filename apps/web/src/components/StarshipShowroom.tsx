"use client";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import ShowroomViewport from "./ShowroomViewport";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { MissionWorkspace } from "./MissionWorkspace";
import { WorkspaceAccent } from "./ui/workspace-accent";

export default function StarshipShowroom() {
  const [open, setOpen] = useState(false);
  const [bay, setBay] = useState("bridge");
  const closeButton = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    closeButton.current?.focus();
    const escape = (event: KeyboardEvent) => { if (event.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", escape);
    return () => { window.removeEventListener("keydown", escape); previousFocus?.focus(); };
  }, [open]);
  const openConsole = useCallback(() => { setBay("bridge"); setOpen(true); }, []);
  const openBay = useCallback((name: string) => { setBay(name); setOpen(true); }, []);
  const descriptions: Record<string, string> = {
    bridge: "Command overview and ship navigation.",
    research: "Evidence, sources, filing provenance and data freshness belong here.",
    analysis: "Cited reports, competing theses, confidence and local model activity belong here.",
    portfolio: "Positions, deterministic risk limits, approvals and paper order history belong here.",
  };
  return <section className="showroom-shell" data-panel-open={open} aria-label="Starship showroom">
    <div className="showroom-stage">
      <ShowroomViewport onConsole={openConsole} onBay={openBay} />
      <Link className="showroom-back" href="/">← return to dashboard</Link>
      <div className="showroom-hint"><span>DRAG TO ORBIT</span><span>SCROLL TO ZOOM</span><span>CLICK THE VIOLET CONSOLE</span></div>
      <button onClick={openConsole} style={{ position: "absolute", bottom: 50, left: 24, padding: "12px 18px", background: "#29203f", border: "1px solid #a78bfa", borderRadius: 8 }}>open bridge terminal</button>
    </div>
    {open && <aside className="showroom-console-panel" role="region" aria-labelledby="room-panel-title">
      <WorkspaceAccent />
      <Button ref={closeButton} variant="outline" size="icon-xs" className="showroom-close" onClick={() => setOpen(false)} aria-label="close workspace">×</Button>
      <p className="eyebrow">{bay} terminal</p><h1 id="room-panel-title">{bay === "bridge" ? "Bridge terminal online." : `${bay} workspace`}</h1>
      <p>{descriptions[bay]}</p>
      {bay !== "bridge" && <div className="showroom-readout"><span>AGENT APPEARANCE</span><strong>{({ research: "scout", analysis: "utility robot", portfolio: "officer" } as Record<string,string>)[bay]} · preview</strong></div>}
      <Badge variant="outline">saved test mission · not live trading</Badge>
      <p>These are the records from our AMD test. Once the real agents are built, their research, reports and paper decisions will appear here in the same format.</p>
      <details className="workspace-records"><summary>view saved mission details</summary><MissionWorkspace bay={bay} /></details>
      <p className="workspace-help">press esc to close · agents are not running yet</p>
      <div className="showroom-readout"><span>TRADING MODE</span><strong>PAPER ONLY</strong></div>
      <div className="showroom-readout"><span>LIVE BROKER</span><strong>NOT CONNECTED</strong></div>
    </aside>}
  </section>;
}
