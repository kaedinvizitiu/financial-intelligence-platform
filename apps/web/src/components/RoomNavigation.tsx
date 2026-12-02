"use client";
import { Button } from "./ui/button";

// Compact, labeled navigation informed by 21st's expandable/segmented tabs.
// Uses existing shadcn primitives; no third-party component source copied.
export function RoomNavigation({ active, onSelect }: { active: string; onSelect: (view:string) => void }) {
  return <nav className="room-navigation" aria-label="Agent bay navigation">
    {["ship","research","analysis","portfolio"].map(view => <Button key={view} size="xs" variant={active === view ? "secondary" : "outline"} aria-pressed={active === view} onClick={() => onSelect(view)}>{view} view</Button>)}
  </nav>;
}
