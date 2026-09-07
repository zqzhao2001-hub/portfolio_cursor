"use client";

import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import { WindowId, desktopIcons } from "@/lib/data";
import { useTheme } from "./useTheme";
import MenuBar from "./MenuBar";
import DesktopIcons from "./DesktopIcons";
import Window from "./Window";
import PixelPet from "./PixelPet";
import AboutContent from "./content/AboutContent";
import ResumeContent from "./content/ResumeContent";
import WorksContent from "./content/WorksContent";
import PhotosContent from "./content/PhotosContent";
import ContactContent from "./content/ContactContent";

const contentMap: Record<WindowId, React.ReactNode> = {
  about: <AboutContent />,
  resume: <ResumeContent />,
  works: <WorksContent />,
  photos: <PhotosContent />,
  contact: <ContactContent />,
};

const offsets: Record<WindowId, { x: number; y: number }> = {
  about: { x: 0, y: -80 },
  resume: { x: 40, y: -40 },
  works: { x: -30, y: 0 },
  photos: { x: 60, y: 40 },
  contact: { x: -60, y: 60 },
};

export default function Desktop() {
  const { dark, toggle } = useTheme();
  const [open, setOpen] = useState<WindowId[]>(["about"]);
  const [zOrder, setZOrder] = useState<WindowId[]>(["about"]);

  const openWindow = (id: WindowId) => {
    setOpen((o) => (o.includes(id) ? o : [...o, id]));
    setZOrder((z) => [...z.filter((w) => w !== id), id]);
  };
  const closeWindow = (id: WindowId) => {
    setOpen((o) => o.filter((w) => w !== id));
  };
  const focusWindow = (id: WindowId) => {
    setZOrder((z) => [...z.filter((w) => w !== id), id]);
  };

  return (
    <main className="relative w-screen h-screen overflow-hidden">
      <MenuBar dark={dark} onToggle={toggle} />
      <DesktopIcons onOpen={openWindow} />

      <div className="absolute inset-0 flex items-center justify-center">
        <AnimatePresence>
          {open.map((id) => {
            const meta = desktopIcons.find((d) => d.id === id)!;
            return (
              <Window
                key={id}
                title={meta.label}
                zIndex={40 + zOrder.indexOf(id)}
                initial={offsets[id]}
                onClose={() => closeWindow(id)}
                onFocus={() => focusWindow(id)}
              >
                {contentMap[id]}
              </Window>
            );
          })}
        </AnimatePresence>
      </div>

      <PixelPet />

      <p className="fixed bottom-2 right-3 z-40 text-[10px] opacity-40 pointer-events-none">
        双击图标打开窗口 · 拖动标题栏移动
      </p>
    </main>
  );
}
