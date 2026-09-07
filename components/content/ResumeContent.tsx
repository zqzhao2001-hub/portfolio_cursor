import { resume } from "@/lib/data";

export default function ResumeContent() {
  return (
    <div className="relative pl-5">
      <div className="absolute left-1.5 top-1 bottom-1 w-px bg-black/10 dark:bg-white/15" />
      <div className="space-y-6">
        {resume.map((item, i) => (
          <div key={i} className="relative">
            <span className="absolute -left-[15px] top-1 w-2.5 h-2.5 rounded-full bg-accent ring-4 ring-white dark:ring-zinc-900" />
            <p className="text-xs text-accent font-medium">{item.period}</p>
            <h3 className="text-sm font-semibold mt-0.5">
              {item.title}
              <span className="opacity-50 font-normal"> · {item.org}</span>
            </h3>
            <p className="text-xs opacity-70 mt-1 leading-relaxed">
              {item.desc}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
