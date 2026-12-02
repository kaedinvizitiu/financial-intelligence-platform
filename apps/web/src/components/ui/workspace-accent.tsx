"use client";
// Adapted from Aceternity's free Moving Border registry component.
// https://ui.aceternity.com/components/moving-border
import { useRef } from "react";
import { motion, useAnimationFrame, useMotionTemplate, useMotionValue, useTransform } from "motion/react";
import { useMotionPreference } from "@/lib/motion-preference";

export function WorkspaceAccent() {
  const path = useRef<SVGRectElement>(null);
  const progress = useMotionValue(0);
  const reducedMotion = useMotionPreference();
  useAnimationFrame(time => {
    const length = path.current?.getTotalLength();
    if (length && !reducedMotion) progress.set((time / 10000 * length) % length);
  });
  const x = useTransform(progress, value => path.current?.getPointAtLength(value).x ?? 0);
  const y = useTransform(progress, value => path.current?.getPointAtLength(value).y ?? 0);
  const transform = useMotionTemplate`translateX(${x}px) translateY(${y}px)`;
  return <div className="workspace-accent" aria-hidden="true">
    <svg width="100%" height="100%"><rect ref={path} width="100%" height="100%" fill="none" /></svg>
    {!reducedMotion && <motion.span style={{ transform }} />}
  </div>;
}
