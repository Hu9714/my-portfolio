const fs = require("fs");
const path = require("path");

const repo = "C:/Users/59933/WorkBuddy/2026-12-11-15-56-47/portfolio";
const resume = "C:/Users/59933/WorkBuddy/2026-12-11-15-56-47/resume-page";
const legacy = path.join(repo, "legacy-portfolio");

function copyDir(src, dst, skip = []) {
  fs.mkdirSync(dst, { recursive: true });
  for (const entry of fs.readdirSync(src)) {
    if (skip.includes(entry)) continue;
    const s = path.join(src, entry);
    const d = path.join(dst, entry);
    if (fs.statSync(s).isDirectory()) copyDir(s, d, skip);
    else fs.copyFileSync(s, d);
  }
}

// 1) 备份原 portfolio 源码（跳过 node_modules / .next / .git）到 legacy-portfolio/
copyDir(repo, legacy, ["node_modules", ".next", ".git", "legacy-portfolio"]);
console.log("原 portfolio 已备份到 legacy-portfolio/");

// 2) 删除根目录的旧源码文件/目录（保留 .git、legacy-portfolio）
const remove = ["app", "public", "next.config.mjs", "next-env.d.ts", "package.json", "package-lock.json", "tsconfig.json", "部署指南.md", ".gitignore"];
for (const name of remove) {
  const p = path.join(repo, name);
  if (fs.existsSync(p)) fs.rmSync(p, { recursive: true, force: true });
}
console.log("根目录旧源码已清理");

// 3) 复制简历项目源码到根目录（跳过 node_modules / dist）
copyDir(resume, repo, ["node_modules", "dist", ".git"]);
console.log("简历代码已复制到根目录");

// 4) 检查根目录
console.log("根目录内容:", fs.readdirSync(repo).filter(n => n !== ".git").join(", "));
