import { contact } from "@/lib/data";

export default function ContactContent() {
  return (
    <div className="space-y-4">
      <p className="text-sm opacity-90">
        欢迎联系我，聊聊合作、项目或任何有意思的想法。
      </p>
      <a
        href={`mailto:${contact.email}`}
        className="inline-block px-4 py-2 rounded-lg bg-accent text-white text-sm font-medium hover:bg-accent-deep transition"
      >
        {contact.email}
      </a>
      <div className="flex flex-wrap gap-2 pt-1">
        {contact.links.map((l) => (
          <a
            key={l.label}
            href={l.url}
            target="_blank"
            rel="noopener noreferrer"
            className="px-3 py-1.5 text-xs rounded-lg border border-black/10 dark:border-white/15 hover:border-accent hover:text-accent transition"
          >
            {l.label}
          </a>
        ))}
      </div>
    </div>
  );
}
