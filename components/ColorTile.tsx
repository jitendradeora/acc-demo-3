import type { ReactNode } from "react";
import { Target, type LucideIcon } from "lucide-react";
import * as LucideIcons from "lucide-react";

/** Colour treatments for the large tiles, in the order they are dealt out. */
const tones = [
  {
    tile: "on-purple bg-linear-to-bl from-purple-500 via-club-purple to-purple-800 text-white",
    icon: "bg-white/15 text-club-blue",
    body: "text-white/85",
    chip: "bg-white/15 text-white",
    ornament: "text-club-blue/50",
    button: "border-white/60 text-white group-hover:bg-white group-hover:text-club-purple",
  },
  {
    tile: "bg-secondary text-primary border border-purple-100",
    icon: "bg-white text-club-purple",
    body: "text-muted-foreground",
    chip: "bg-purple-100 text-purple-900",
    ornament: "text-club-purple/25",
    button: "border-club-purple text-club-purple group-hover:bg-club-purple group-hover:text-white",
  },
  {
    tile: "on-purple bg-linear-to-br from-purple-800 to-primary text-white",
    icon: "bg-white/15 text-club-blue",
    body: "text-white/85",
    chip: "bg-white/15 text-white",
    ornament: "text-club-blue/40",
    button: "border-white/60 text-white group-hover:bg-white group-hover:text-club-purple",
  },
  {
    tile: "bg-linear-to-bl from-club-blue to-club-blue/65 text-primary",
    icon: "bg-white/70 text-club-purple",
    body: "text-primary/80",
    chip: "bg-white/55 text-primary",
    ornament: "text-club-purple/35",
    button: "border-club-purple text-club-purple group-hover:bg-club-purple group-hover:text-white",
  },
  {
    tile: "bg-white text-primary border border-border",
    icon: "bg-club-blue/30 text-club-purple",
    body: "text-muted-foreground",
    chip: "bg-secondary text-primary",
    ornament: "text-club-purple/20",
    button: "border-club-purple text-club-purple group-hover:bg-club-purple group-hover:text-white",
  },
];

export type Tone = (typeof tones)[number];

export const getTone = (index: number): Tone => tones[index % tones.length];

/** Lucide component for an icon name typed in WordPress ("user-plus" or "UserPlus"). */
export function resolveIcon(name?: string | null): LucideIcon {
  if (!name) return Target;
  const icons = LucideIcons as unknown as Record<string, LucideIcon>;
  const pascal = name
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join("");
  return icons[name] ?? icons[pascal] ?? Target;
}

/** Large coloured tile with a star pattern fading out of its far corner. */
export function ColorTile({
  tone,
  icon,
  children,
}: {
  tone: Tone;
  icon?: string | null;
  children: ReactNode;
}) {
  const Icon = resolveIcon(icon);
  return (
    <div
      className={`relative isolate flex h-full flex-col overflow-hidden rounded-3xl p-7 md:p-9 ${tone.tile}`}
    >
      <div
        aria-hidden="true"
        className={`star-corner absolute left-3 top-3 -z-10 h-56 w-64 ${tone.ornament}`}
      />
      <div
        className={`mb-6 flex size-16 shrink-0 items-center justify-center rounded-2xl ${tone.icon}`}
      >
        <Icon size={30} strokeWidth={1.75} />
      </div>
      {children}
    </div>
  );
}
