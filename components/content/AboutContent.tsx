import { profile } from "@/lib/data";

export default function AboutContent() {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-4">
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-accent to-accent-deep flex items-center justify-center text-2xl text-white font-bold">
          {profile.name.slice(0, 1)}
        </div>
        <div>
          <h2 className="text-lg font-bold">{profile.name}</h2>
          <p className="text-sm opacity-70">{profile.role}</p>
          <p className="text-xs opacity-50">{profile.location}</p>
        </div>
      </div>
      <p className="text-sm leading-relaxed opacity-90">{profile.intro}</p>
      <div className="flex flex-wrap gap-2 pt-1">
        {profile.tags.map((t) => (
          <span
            key={t}
            className="px-2.5 py-1 text-xs rounded-full bg-accent/10 text-accent border border-accent/20"
          >
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}
