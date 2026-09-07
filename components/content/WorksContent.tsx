import { works } from "@/lib/data";

export default function WorksContent() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {works.map((w) => (
        <a
          key={w.title}
          href={w.link}
          target="_blank"
          rel="noopener noreferrer"
          className="group rounded-lg overflow-hidden border border-black/10 dark:border-white/10 hover:border-accent/50 hover:-translate-y-0.5 transition"
        >
          <div
            className="h-28 flex items-end p-3"
            style={{
              background: `linear-gradient(135deg, ${w.cover}, ${w.cover}99)`,
            }}
          >
            <span className="text-xs text-white/90 bg-black/20 px-2 py-0.5 rounded">
              {w.year}
            </span>
          </div>
          <div className="p-3">
            <h3 className="text-sm font-semibold group-hover:text-accent transition">
              {w.title}
            </h3>
            <p className="text-xs opacity-50">{w.role}</p>
            <p className="text-xs opacity-70 mt-1 leading-relaxed">{w.desc}</p>
          </div>
        </a>
      ))}
    </div>
  );
}
