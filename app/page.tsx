// ============================================================
// 个人信息配置区 —— 替换真实信息时，只需修改本文件顶部的 profile 对象
// 以及 app/layout.tsx 中的 metadata（姓名、简介、域名）。
// 页面结构、样式、SEO 均已就绪，无需改动。
// ============================================================

const profile = {
  name: "张明",
  title: "全栈开发工程师",
  location: "中国 · 深圳",
  tagline: "用代码构建简单而可靠的产品",
  avatarText: "张",
  intro: [
    "你好，我是张明，一名热爱创造的全栈开发工程师，目前在深圳工作。",
    "我专注于 Web 应用开发与用户体验设计，擅长把复杂问题拆解成清晰、可维护的解决方案。过去几年里，我参与了从 0 到 1 的产品搭建，也持续优化过日活百万级线上系统。",
    "工作之外，我喜欢写技术博客、参与开源项目，也热爱旅行和摄影。",
  ],
  skills: [
    { name: "TypeScript / JavaScript", detail: "主力开发语言" },
    { name: "React / Next.js", detail: "前端框架与 SSR" },
    { name: "Node.js", detail: "服务端开发" },
    { name: "PostgreSQL / MySQL", detail: "关系型数据库" },
    { name: "Tailwind CSS", detail: "界面样式" },
    { name: "Docker / Git", detail: "工程化与协作" },
  ],
  projects: [
    {
      title: "智能任务看板",
      description: "支持拖拽排序、实时协作与数据可视化的团队任务管理工具，服务 100+ 团队。",
      tags: ["Next.js", "TypeScript", "PostgreSQL"],
      demo: "https://example.com",
      code: "https://github.com/yourname/project-one",
    },
    {
      title: "开发者博客平台",
      description: "基于 Markdown 的静态博客系统，支持全文搜索、标签分类与自动 SEO 优化。",
      tags: ["React", "MDX", "Vercel"],
      demo: "https://example.com",
      code: "https://github.com/yourname/project-two",
    },
    {
      title: "数据可视化面板",
      description: "面向运营团队的实时数据看板，整合多数据源，提供交互式图表与告警能力。",
      tags: ["Vue", "ECharts", "Node.js"],
    },
  ],
  email: "hello@example.com",
  socials: [
    { label: "GitHub", href: "https://github.com/yourname" },
    { label: "掘金", href: "https://juejin.cn/user/yourname" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/yourname" },
  ],
  copyright: "张明",
};

export default function Home() {
  return (
    <>
      <nav className="nav" aria-label="主导航">
        <div className="container nav-inner">
          <a className="nav-brand" href="#home">{profile.name}</a>
          <div className="nav-links">
            <a href="#about">关于</a>
            <a href="#skills">技能</a>
            <a href="#projects">项目</a>
            <a href="#contact">联系</a>
          </div>
        </div>
      </nav>

      <main>
        <section id="home" className="hero" aria-labelledby="hero-title">
          <div className="container hero-inner">
            <div className="avatar" aria-hidden="true">{profile.avatarText}</div>
            <p className="eyebrow">{profile.title} · {profile.location}</p>
            <h1 id="hero-title">{profile.tagline}</h1>
            <p className="hero-sub">
              我是 <strong>{profile.name}</strong>，一名{profile.title}，专注于打造简洁而可靠的产品体验。
            </p>
            <div className="hero-actions">
              <a className="btn btn-primary" href="#projects">查看项目</a>
              <a className="btn btn-ghost" href="#contact">联系我</a>
            </div>
          </div>
        </section>

        <section id="about" className="section" aria-labelledby="about-title">
          <div className="container">
            <h2 id="about-title" className="section-title">关于我</h2>
            <div className="about-text">
              {profile.intro.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>
        </section>

        <section id="skills" className="section section-soft" aria-labelledby="skills-title">
          <div className="container">
            <h2 id="skills-title" className="section-title">技能栈</h2>
            <div className="skill-grid">
              {profile.skills.map((skill) => (
                <article className="skill-card" key={skill.name}>
                  <h3>{skill.name}</h3>
                  <p>{skill.detail}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="projects" className="section" aria-labelledby="projects-title">
          <div className="container">
            <h2 id="projects-title" className="section-title">精选项目</h2>
            <div className="project-list">
              {profile.projects.map((project) => (
                <article className="project-card" key={project.title}>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="tags">
                    {project.tags.map((tag) => (
                      <span className="tag" key={tag}>{tag}</span>
                    ))}
                  </div>
                  <div className="project-links">
                    {project.demo && (
                      <a href={project.demo} target="_blank" rel="noopener noreferrer" aria-label={`查看 ${project.title} 在线演示`}>
                        在线演示 ↗
                      </a>
                    )}
                    {project.code && (
                      <a href={project.code} target="_blank" rel="noopener noreferrer" aria-label={`查看 ${project.title} 源代码`}>
                        源代码 ↗
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="section section-soft" aria-labelledby="contact-title">
          <div className="container">
            <h2 id="contact-title" className="section-title">联系我</h2>
            <p className="contact-intro">有合作想法或想聊聊技术？欢迎通过以下方式联系我，我通常会在 24 小时内回复。</p>
            <div className="contact-list">
              <a className="contact-item" href={`mailto:${profile.email}`}>{profile.email}</a>
              {profile.socials.map((social) => (
                <a
                  className="contact-item"
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`访问我的 ${social.label} 主页`}
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container">
          <p>© {new Date().getFullYear()} {profile.copyright} · Built with Next.js</p>
        </div>
      </footer>
    </>
  );
}
