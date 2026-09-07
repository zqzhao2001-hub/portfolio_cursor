import { photos } from "@/lib/data";

export default function PhotosContent() {
  return (
    <div className="grid grid-cols-3 gap-2">
      {photos.map((p, i) => (
        <div
          key={i}
          className="aspect-square rounded-lg flex items-end p-2 hover:scale-[1.03] transition"
          style={{ background: `linear-gradient(135deg, ${p.color}, ${p.color}88)` }}
        >
          <span className="text-[10px] text-white/90 bg-black/20 px-1.5 py-0.5 rounded">
            {p.caption}
          </span>
        </div>
      ))}
    </div>
  );
}
