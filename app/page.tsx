// ============================================================
// 个人信息配置区 —— 所有内容根据简历填写，替换信息时改这里即可
// SEO 标题/描述见 app/layout.tsx
// ============================================================

const profile = {
  name: "胡宏励",
  title: "运维 / SRE / 大数据运维实习生",
  location: "中国 · 大连",
  tagline: "专注运维与 SRE，让系统稳定可靠地运行",
  avatarText: "胡",
  intro: [
    "你好，我是胡宏励，一名运维 / SRE / 大数据运维方向的实习生，目前就读于大连海洋大学，生活在大连。",
    "我熟悉 Linux 系统与常用运维命令，了解 Docker、Kubernetes 容器化部署，接触过 Redis、Kafka、Spark Streaming 等数据与中间件技术，也在持续补全自动化运维方面的知识。",
    "我喜欢把实验和排错过程整理成文档，沉淀可复用的经验，期待在实践中不断成长。",
  ],
  skills: [
    { name: "Linux 系统与运维", detail: "环境搭建 / 日志查看 / 进程与网络排查" },
    { name: "Shell / Ansible", detail: "脚本基础与自动化配置管理" },
    { name: "Docker", detail: "镜像构建 / 容器运行 / 端口与数据卷" },
    { name: "Kubernetes", detail: "Pod / Deployment / Service / ConfigMap" },
    { name: "Redis / MySQL", detail: "数据结构与持久化 / SQL 与索引优化" },
    { name: "Kafka / Spark Streaming", detail: "消息队列与流式数据处理基础" },
    { name: "Python / Git / WSL", detail: "开发基础与工具链" },
    { name: "红帽 Linux 初级认证", detail: "已持有" },
  ],
  projects: [
    {
      title: "基于 Docker + K8s 的服务部署与环境管理实践",
      description: "在 WSL/Linux 环境下搭建实验环境，使用 Docker 完成应用镜像打包与容器化部署；通过 Kubernetes 部署多实例应用，配置 Deployment 与 Service，理解副本伸缩与服务暴露流程，并整理部署文档与常见问题记录。",
      tags: ["Linux", "Docker", "Kubernetes", "Shell", "Git"],
    },
    {
      title: "Kafka + Spark Streaming 流式数据处理管道",
      description: "搭建消息队列与流式处理链路，完成数据从采集、传输到处理的基础流程：Kafka 负责消息收发，Spark Streaming 进行流式计算与结果输出，并记录链路调试与故障排查过程。",
      tags: ["Kafka", "Spark Streaming", "Python", "Linux"],
    },
  ],
  education: {
    school: "大连海洋大学",
    major: "计算机类专业 · 本科",
    period: "2024/09 - 2028/06",
    courses: "主修课程：Linux 操作系统、计算机网络、数据库原理、数据结构、操作系统、分布式基础",
    note: "2028 届本科在读（2024.09 入学，预计 2028.06 毕业）；政治面貌：团员",
  },
  email: "599336220@qq.com",
  phone: "13755259714",
  socials: [{ label: "GitHub", href: "https://github.com/Hu9714" }],
  copyright: "胡宏励",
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
            <a href="#education">教育</a>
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
              我是 <strong>{profile.name}</strong>，一名{profile.title}，专注于基础设施与数据链路的稳定可靠。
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
            <h2 id="skills-title" className="section-title">专业技能</h2>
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
            <h2 id="projects-title" className="section-title">项目经历</h2>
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
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="education" className="section section-soft" aria-labelledby="education-title">
          <div className="container">
            <h2 id="education-title" className="section-title">教育经历</h2>
            <article className="edu-card">
              <div className="edu-head">
                <h3>{profile.education.school}</h3>
                <span className="edu-period">{profile.education.period}</span>
              </div>
              <p className="edu-major">{profile.education.major}</p>
              <p>{profile.education.courses}</p>
              <p className="edu-note">{profile.education.note}</p>
            </article>
          </div>
        </section>

        <section id="contact" className="section" aria-labelledby="contact-title">
          <div className="container">
            <h2 id="contact-title" className="section-title">联系我</h2>
            <p className="contact-intro">欢迎交流运维、SRE 与数据处理相关的话题，或聊聊技术学习与成长。</p>
            <div className="contact-list">
              <a className="contact-item" href={`mailto:${profile.email}`}>{profile.email}</a>
              <a className="contact-item" href={`tel:${profile.phone}`}>{profile.phone}</a>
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
