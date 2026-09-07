"use client";

import { useEffect, useState } from "react";
import { profile } from "@/lib/data";

export default function MenuBar({
  dark,
  onToggle,
}: {
  dark: boolean;
  onToggle: () => void;
}) {
  const [time, setTime] = useState("");

  useEffect(() => {
    const update = () => {
      const now = new Date();
      const w = ["周日", "周一", "周二", "周三", "周四", "周五", "周六"][
        now.getDay()
      ];
      setTime(
        `${w} ${now.getHours().toString().padStart(2, "0")}:${now
          .getMinutes()
          .toString()
          .padStart(2, "0")}`
      );
    };
    update();
    const t = setInterval(update, 10000);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-4 h-9 text-xs backdrop-blur-md bg-white/60 dark:bg-black/40 border-b border-black/5 dark:border-white/10">
      <div className="flex items-center gap-3">
        <span className="w-2.5 h-2.5 rounded-full bg-accent" />
        <span className="font-semibold">{profile.name}</span>
      </div>
      <div className="flex items-center gap-4">
        <button
          onClick={onToggle}
          className="px-2 py-0.5 rounded-md hover:bg-black/5 dark:hover:bg-white/10 transition"
          aria-label="切换深色模式"
        >
          {dark ? "浅色" : "深色"}
        </button>
        <span className="tabular-nums opacity-70">{time}</span>
      </div>
    </div>
  );
}
