"use client";

import { desktopIcons, WindowId } from "@/lib/data";

const glyphMap: Record<string, string> = {
  person: "◔",
  doc: "▤",
  folder: "▧",
  photo: "▦",
  mail: "✉",
};

export default function DesktopIcons({
  onOpen,
}: {
  onOpen: (id: WindowId) => void;
}) {
  return (
    <div className="absolute top-14 left-4 flex flex-col gap-5 z-10">
      {desktopIcons.map((icon) => (
        <button
          key={icon.id}
          onDoubleClick={() => onOpen(icon.id)}
          onClick={() => onOpen(icon.id)}
          className="group flex flex-col items-center gap-1 w-20 select-none"
        >
          <span className="flex items-center justify-center w-14 h-14 rounded-2xl bg-white/70 dark:bg-white/10 border border-black/5 dark:border-white/10 text-2xl text-accent shadow-sm group-hover:scale-105 group-active:scale-95 transition">
            {glyphMap[icon.glyph]}
          </span>
          <span className="text-[11px] px-1.5 rounded bg-black/0 group-hover:bg-accent group-hover:text-white transition">
            {icon.label}
          </span>
        </button>
      ))}
    </div>
  );
}
