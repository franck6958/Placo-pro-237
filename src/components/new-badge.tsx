"use client";

import { useSyncExternalStore } from "react";
import { cn } from "@/lib/cn";

/** Durée pendant laquelle une photo est signalée comme nouvelle. */
const NEW_FOR_MS = 48 * 60 * 60 * 1000;

/** Minute courante, relue chaque minute (0 côté serveur : rien n'est « nouveau » au rendu statique). */
function subscribe(cb: () => void) {
  const id = window.setInterval(cb, 60_000);
  return () => window.clearInterval(id);
}
const minuteNow = () => Math.floor(Date.now() / 60_000);
const serverMinute = () => 0;

/**
 * Pastille « Nouveau » affichée pendant 48 h après `addedAt`.
 * Calculée dans le navigateur, donc valable aussi sur la version WordPress (site statique).
 */
export function NewBadge({ addedAt, className }: { addedAt?: string; className?: string }) {
  const minute = useSyncExternalStore(subscribe, minuteNow, serverMinute);
  if (!addedAt || minute === 0) return null;
  const age = minute * 60_000 - new Date(addedAt).getTime();
  if (age < 0 || age > NEW_FOR_MS) return null;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full bg-gold-gradient px-2.5 py-1 text-[0.65rem] font-bold tracking-[0.16em] text-white uppercase shadow-glow",
        className,
      )}
    >
      <span aria-hidden className="size-1.5 animate-pulse rounded-full bg-white motion-reduce:animate-none" />
      Nouveau
    </span>
  );
}
