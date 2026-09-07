"use client";

import { motion, useDragControls } from "framer-motion";
import { ReactNode } from "react";

export default function Window({
  title,
  children,
  onClose,
  onFocus,
  zIndex,
  initial,
}: {
  title: string;
  children: ReactNode;
  onClose: () => void;
  onFocus: () => void;
  zIndex: number;
  initial: { x: number; y: number };
}) {
  const controls = useDragControls();

  return (
    <motion.div
      drag
      dragListener={false}
      dragControls={controls}
      dragMomentum={false}
      onMouseDown={onFocus}
      initial={{ opacity: 0, scale: 0.94, x: initial.x, y: initial.y }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.94 }}
      transition={{ type: "spring", stiffness: 320, damping: 26 }}
      style={{ zIndex }}
      className="absolute w-[min(560px,88vw)] max-h-[76vh] rounded-xl overflow-hidden shadow-2xl border border-black/10 dark:border-white/10 bg-white/90 dark:bg-zinc-900/90 backdrop-blur-xl"
    >
      <div
        onPointerDown={(e) => controls.start(e)}
        className="win-bar cursor-grab active:cursor-grabbing flex items-center gap-2 px-3 h-9 bg-black/5 dark:bg-white/5 border-b border-black/5 dark:border-white/10 touch-none"
      >
        <button
          onClick={onClose}
          onPointerDown={(e) => e.stopPropagation()}
          className="w-3 h-3 rounded-full bg-red-400 hover:bg-red-500 transition"
          aria-label="关闭"
        />
        <span className="w-3 h-3 rounded-full bg-yellow-400/70" />
        <span className="w-3 h-3 rounded-full bg-green-400/70" />
        <span className="ml-2 text-xs font-medium opacity-70">{title}</span>
      </div>
      <div className="win-scroll overflow-y-auto p-5 max-h-[calc(76vh-2.25rem)]">
        {children}
      </div>
    </motion.div>
  );
}
