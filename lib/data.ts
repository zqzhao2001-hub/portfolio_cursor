export type WindowId =
  | "about"
  | "resume"
  | "works"
  | "photos"
  | "contact";

export interface DesktopIcon {
  id: WindowId;
  label: string;
  glyph: string;
}

export const profile = {
  name: "你的名字",
  role: "全栈开发者 / 设计爱好者",
  location: "中国",
  intro:
    "这里放一段简短的自我介绍。我热衷于把复杂的想法转化为清晰、可靠、快速的产品体验。",
  tags: ["React", "Next.js", "TypeScript", "Node.js", "UI 设计"],
};

export const desktopIcons: DesktopIcon[] = [
  { id: "about", label: "关于我", glyph: "person" },
  { id: "resume", label: "简历", glyph: "doc" },
  { id: "works", label: "作品", glyph: "folder" },
  { id: "photos", label: "照片", glyph: "photo" },
  { id: "contact", label: "联系", glyph: "mail" },
];

export interface ResumeItem {
  period: string;
  title: string;
  org: string;
  desc: string;
}

export const resume: ResumeItem[] = [
  {
    period: "2024 - 至今",
    title: "高级前端工程师",
    org: "某科技公司",
    desc: "负责核心产品的前端架构与交互实现，主导多个从 0 到 1 的项目。",
  },
  {
    period: "2022 - 2024",
    title: "前端工程师",
    org: "某互联网公司",
    desc: "参与 Web 应用开发，优化性能与用户体验。",
  },
  {
    period: "2018 - 2022",
    title: "计算机科学 本科",
    org: "某大学",
    desc: "主修计算机科学与技术，专注于软件工程方向。",
  },
];

export interface Work {
  title: string;
  role: string;
  year: string;
  desc: string;
  link: string;
  cover: string;
}

export const works: Work[] = [
  {
    title: "项目一",
    role: "全栈开发",
    year: "2025",
    desc: "一句话描述这个项目做了什么、用了什么技术。",
    link: "https://example.com",
    cover: "#F97316",
  },
  {
    title: "项目二",
    role: "前端开发",
    year: "2024",
    desc: "一句话描述这个项目做了什么、用了什么技术。",
    link: "https://example.com",
    cover: "#38BDF8",
  },
  {
    title: "项目三",
    role: "个人项目",
    year: "2024",
    desc: "一句话描述这个项目做了什么、用了什么技术。",
    link: "https://example.com",
    cover: "#A78BFA",
  },
  {
    title: "项目四",
    role: "设计 + 开发",
    year: "2023",
    desc: "一句话描述这个项目做了什么、用了什么技术。",
    link: "https://example.com",
    cover: "#34D399",
  },
];

export interface Photo {
  caption: string;
  color: string;
}

export const photos: Photo[] = [
  { caption: "旅途一", color: "#F97316" },
  { caption: "旅途二", color: "#38BDF8" },
  { caption: "日常", color: "#A78BFA" },
  { caption: "风景", color: "#34D399" },
  { caption: "城市", color: "#F472B6" },
  { caption: "光影", color: "#FBBF24" },
];

export const contact = {
  email: "you@example.com",
  links: [
    { label: "GitHub", url: "https://github.com/yourname" },
    { label: "LinkedIn", url: "https://linkedin.com/in/yourname" },
    { label: "Twitter / X", url: "https://x.com/yourname" },
  ],
};
