import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "个人作品集",
  description: "简介、简历与作品 - 桌面风格个人网站",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh" suppressHydrationWarning>
      <body className="font-mono">{children}</body>
    </html>
  );
}
