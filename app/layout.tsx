import type { Metadata } from "next";
import "./globals.css";

// SEO 基础信息：siteUrl 部署到 Vercel 后换成你的真实域名
const siteUrl = "https://your-portfolio.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "张明 · 个人介绍",
    template: "%s | 张明",
  },
  description: "张明的个人介绍网站，全栈开发工程师，专注 Web 应用开发与用户体验。",
  openGraph: {
    title: "张明 · 个人介绍",
    description: "全栈开发工程师，专注 Web 应用开发与用户体验。",
    type: "website",
    locale: "zh_CN",
    url: siteUrl,
    siteName: "张明的个人介绍",
  },
  twitter: {
    card: "summary_large_image",
    title: "张明 · 个人介绍",
    description: "全栈开发工程师，专注 Web 应用开发与用户体验。",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
