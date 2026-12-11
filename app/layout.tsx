import type { Metadata } from "next";
import "./globals.css";

// SEO 基础信息：siteUrl 部署到 Vercel 后换成你的真实域名
const siteUrl = "https://my-portfolio.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "胡宏励 · 个人介绍",
    template: "%s | 胡宏励",
  },
  description: "胡宏励的个人介绍网站，运维 / SRE / 大数据运维实习生，专注 Linux、Docker、Kubernetes 与流式数据处理。",
  openGraph: {
    title: "胡宏励 · 个人介绍",
    description: "运维 / SRE / 大数据运维实习生，专注 Linux、Docker、Kubernetes 与流式数据处理。",
    type: "website",
    locale: "zh_CN",
    url: siteUrl,
    siteName: "胡宏励的个人介绍",
  },
  twitter: {
    card: "summary_large_image",
    title: "胡宏励 · 个人介绍",
    description: "运维 / SRE / 大数据运维实习生，专注 Linux、Docker、Kubernetes 与流式数据处理。",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN" data-theme="light">
      <body>{children}</body>
    </html>
  );
}
