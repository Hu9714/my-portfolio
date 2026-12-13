"use client";

import { useState } from "react";

// ============================================================
// 个人信息配置区 —— 所有内容根据简历填写，替换信息时改这里即可
// SEO 标题/描述见 app/layout.tsx
// ============================================================

const profile = {
  name: "胡宏励",
  title: "运维 / SRE / 大数据运维实习生",
  location: "中国 · 大连",
  tagline: "专注运维与 SRE，让系统稳定可靠地运行",
  email: "599336220@qq.com",
  phone: "13755259714",
  socials: [{ label: "GitHub", href: "https://github.com/Hu9714" }],
  copyright: "胡宏励",
};

// 技能按运维层次分组（突出岗位相关能力）
const skillGroups = [
  {
    title: "系统与基础",
    code: "01",
    desc: "Linux 根基与自动化",
    items: [
      { name: "Linux 系统与运维", detail: "环境搭建 / 日志查看 / 进程与网络排查" },
      { name: "Shell / Ansible", detail: "脚本基础与自动化配置管理" },
      { name: "红帽 Linux 认证", detail: "RHCSA 已持有" },
    ],
  },
  {
    title: "容器与编排",
    code: "02",
    desc: "云原生部署能力",
    items: [
      { name: "Docker", detail: "镜像构建 / 容器运行 / 端口与数据卷" },
      { name: "Kubernetes", detail: "Pod / Deployment / Service / ConfigMap" },
    ],
  },
  {
    title: "数据与中间件",
    code: "03",
    desc: "数据链路与存储",
    items: [
      { name: "Redis / MySQL", detail: "数据结构与持久化 / SQL 与索引优化" },
      { name: "Kafka / Spark Streaming", detail: "消息队列与流式数据处理基础" },
      { name: "Python / Git / WSL", detail: "开发基础与工具链" },
    ],
  },
  {
    title: "云平台",
    code: "04",
    desc: "AWS 与阿里云实操经验",
    items: [
      { name: "AWS", detail: "VPC / 子网规划、公有与私有子网配置" },
      { name: "阿里云 ECS", detail: "服务器部署、公网访问、留言板上线" },
    ],
  },
];

const projects = [
  {
    title: "容器化网页留言板",
    feature: true,
    description:
      "我的第一个完整小项目。Flask 做后端业务、Redis 存留言数据、Nginx 反向代理对外提供访问。先用 docker run 手动部署，再用 Docker Compose 单机编排；部署后继续迭代新增业务功能，完整走过容器镜像、自定义网络、数据卷，以及开发与生产环境的差异。最后部署到阿里云 ECS，公网可访问。",
    tags: ["Flask", "Redis", "Nginx", "Docker", "Docker Compose", "阿里云 ECS"],
    flow: [
      { step: "业务", value: "Flask + Redis + Nginx" },
      { step: "部署", value: "docker run → Compose 编排" },
      { step: "上线", value: "阿里云 ECS · 公网可访问" },
    ],
    images: [
      { src: "/images/messageboard-compose.png", alt: "Docker Compose 启动后三个容器运行状态与自定义网络" },
      { src: "/images/aliyun-ecs.png", alt: "阿里云 ECS 服务器运行实例详情" },
    ],
  },
  {
    title: "Kafka + Spark Streaming 流式数据处理管道",
    description:
      "搭建消息队列与流式处理链路，完成数据从采集、传输到处理的基础流程：Kafka 负责消息收发，Spark Streaming 进行流式计算与结果输出，并记录链路调试与故障排查过程。",
    tags: ["Kafka", "Spark Streaming", "Python", "Linux"],
    images: [
      { src: "/images/kafka-lab.png", alt: "Kafka 生产者消费者实验截图" },
    ],
  },
];

const certifications = [
  {
    name: "Red Hat Certified System Administrator (RHCSA)",
    issuer: "Red Hat",
    date: "2026-04-29",
    detail: "证书编号 260-056-148",
    image: "/images/rhcsa-cert.png",
    verify: "https://www.credly.com/badges/e3a661ae-1b26-418e-adf7-3aa2af6faa3f",
  },
  {
    name: "全国大学生数学竞赛 · 非数学A类 国家三等奖",
    issuer: "第十七届 · 中国数学会",
    date: "2025-12",
    detail: "编号 CMS（辽）F20251417",
    image: "/images/award-math-national-3rd.jpg",
    verify: "",
  },
  {
    name: "全国大学生数学竞赛 · 非数学A类 省级二等奖",
    issuer: "第十七届 · 辽宁省数学学会",
    date: "2025-12",
    detail: "指导教师 孙华",
    image: "/images/award-math-province-2nd.jpg",
    verify: "",
  },
  {
    name: "大连市大学生数学竞赛 · 理工类 市三等奖",
    issuer: "第三十二届 · 大连市数学学会",
    date: "2025-06",
    detail: "指导教师 齐丽岩",
    image: "/images/award-math-city-3rd.jpg",
    verify: "",
  },
];

// 实验记录 —— 想放截图时，把图片放进 public/images/，再把 image 填成 "/images/文件名.png" 即可。
// image 留空 "" 时显示占位槽位，填了路径就自动显示截图（点击可放大）。
const labNotes = [
  {
    code: "lab/01",
    title: "Linux 环境与服务管理",
    desc: "在 WSL 里搭环境，练服务管理、进程与日志排查。",
    tag: "Linux",
    image: "",
  },
  {
    code: "lab/02",
    title: "AWS VPC 网络规划",
    desc: "在 AWS 上划分子网，配置公有与私有子网。",
    tag: "AWS",
    image: "/images/aws-vpc.jpg",
  },
  {
    code: "lab/03",
    title: "Docker 镜像与容器",
    desc: "构建镜像、容器运行、端口映射与数据卷。",
    tag: "Docker",
    image: "",
  },
  {
    code: "lab/04",
    title: "Kubernetes 部署实践",
    desc: "配 Deployment、Service，看副本伸缩与服务暴露。",
    tag: "K8s",
    image: "",
  },
  {
    code: "lab/05",
    title: "Redis 数据结构与持久化",
    desc: "练常用数据结构，验证 RDB / AOF 持久化。",
    tag: "Redis",
    image: "",
  },
  {
    code: "lab/06",
    title: "Kafka + Spark 流式处理",
    desc: "搭消息链路，做流式计算与结果输出。",
    tag: "Streaming",
    image: "",
  },
];

const intro = [
  "你好，我是胡宏励，一名运维 / SRE / 大数据运维方向的实习生，目前就读于大连海洋大学，生活在大连。",
  "我熟悉 Linux 系统与常用运维命令，了解 Docker、Kubernetes 容器化部署，接触过 Redis、Kafka、Spark Streaming 等数据与中间件技术；也在 AWS 和阿里云上动手配置过 VPC 网络与云服务器，把项目真正跑到了公网。",
  "课余喜欢打篮球，拿过校内比赛的冠军。我习惯把实验和排错过程整理成文档，沉淀可复用的经验——做事认真，也保持对生活的热情。",
];

const education = {
  school: "大连海洋大学",
  major: "计算机类专业 · 本科",
  period: "2024/09 - 2028/06",
  courses: "主修课程：Linux 操作系统、计算机网络、数据库原理、数据结构、操作系统、分布式基础",
  note: "2028 届本科在读（2024.09 入学，预计 2028.06 毕业）；政治面貌：团员",
};

export default function Home() {
  const [lightbox, setLightbox] = useState<string | null>(null);

  return (
    <>
      <nav className="nav" aria-label="主导航">
        <div className="container nav-inner">
          <a className="nav-brand" href="#home">{profile.name}</a>
          <div className="nav-links">
            <a href="#about">关于</a>
            <a href="#skills">技能</a>
            <a href="#projects">项目</a>
            <a href="#labs">实验</a>
            <a href="#certs">证书</a>
            <a href="#education">教育</a>
            <a href="#life">生活</a>
            <a href="#contact">联系</a>
          </div>
        </div>
      </nav>

      <main>
        <section id="home" className="hero" aria-labelledby="hero-title">
          <div className="container hero-grid">
            <div className="hero-intro">
              <div className="hero-identity">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/avatar.png"
                  alt={profile.name}
                  className="avatar-photo"
                  width={92}
                  height={92}
                />
                <div className="identity-lines">
                  <p className="identity-handle">hulongli</p>
                  <p className="identity-role">{profile.title}</p>
                </div>
              </div>
              <h1 id="hero-title">{profile.tagline}</h1>
              <p className="hero-sub">
                把服务器、容器和数据管道照顾好，是我最擅长的事。目前在大连海洋大学读书，也在真实项目里持续练习。
              </p>
              <div className="hero-actions">
                <a className="btn btn-primary" href="#projects">看我做过什么</a>
                <a className="btn btn-ghost" href="#contact">聊聊</a>
              </div>
            </div>

            <aside className="status-card" aria-label="个人状态概览">
              <div className="status-top">
                <span className="status-dot" aria-hidden="true"></span>
                <span className="status-state">可用 · 寻找实习机会</span>
              </div>
              <dl className="status-list">
                <div className="status-row">
                  <dt>whoami</dt>
                  <dd>{profile.name} / hulongli</dd>
                </div>
                <div className="status-row">
                  <dt>base</dt>
                  <dd>{profile.location}</dd>
                </div>
                <div className="status-row">
                  <dt>focus</dt>
                  <dd>Linux · K8s · 云平台</dd>
                </div>
                <div className="status-row">
                  <dt>cert</dt>
                  <dd><span className="verified-mark" aria-hidden="true">✓</span> RHCSA 已认证</dd>
                </div>
              </dl>
              <div className="status-foot">
                <span>uptime</span>
                <span>持续学习中</span>
              </div>
            </aside>
          </div>
        </section>

        <section id="about" className="section" aria-labelledby="about-title">
          <div className="container">
            <h2 id="about-title" className="section-title">关于我</h2>
            <div className="about-text">
              {intro.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>
        </section>

        <section id="skills" className="section section-soft" aria-labelledby="skills-title">
          <div className="container">
            <h2 id="skills-title" className="section-title">专业技能</h2>
            <div className="skill-groups">
              {skillGroups.map((group) => (
                <article className="skill-group" key={group.title}>
                  <div className="group-head">
                    <span className="group-icon" aria-hidden="true">{group.code}</span>
                    <h3>{group.title}</h3>
                  </div>
                  <p className="group-desc">{group.desc}</p>
                  <ul className="group-items">
                    {group.items.map((item) => (
                      <li key={item.name}>
                        <span className="item-name">{item.name}</span>
                        <span className="item-detail">{item.detail}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="projects" className="section" aria-labelledby="projects-title">
          <div className="container">
            <h2 id="projects-title" className="section-title">项目经历</h2>
            <div className="project-list">
              {projects.map((project) => (
                <article className={`project-card${project.feature ? " project-feature" : ""}`} key={project.title}>
                  <div className="project-head">
                    {project.feature && <span className="feature-flag">第一个完整项目</span>}
                    <h3>{project.title}</h3>
                  </div>
                  <p>{project.description}</p>
                  {project.flow && (
                    <dl className="project-flow">
                      {project.flow.map((item) => (
                        <div key={item.step}>
                          <dt>{item.step}</dt>
                          <dd>{item.value}</dd>
                        </div>
                      ))}
                    </dl>
                  )}
                  <div className="tags">
                    {project.tags.map((tag) => (
                      <span className="tag" key={tag}>{tag}</span>
                    ))}
                  </div>
                  {project.images.length > 0 && (
                    <div className="project-images">
                      {project.images.map((image) => (
                        <button
                          type="button"
                          className="image-thumb"
                          key={image.src}
                          onClick={() => setLightbox(image.src)}
                          aria-label={`放大查看：${image.alt}`}
                        >
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={image.src} alt={image.alt} loading="lazy" />
                          <span className="zoom-hint">点击放大</span>
                        </button>
                      ))}
                    </div>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="labs" className="section section-soft" aria-labelledby="labs-title">
          <div className="container">
            <h2 id="labs-title" className="section-title">实验记录</h2>
            <p className="labs-intro">动手跑过的环境，比清单更能说明问题。截图位随你喜欢往里填。</p>
            <div className="lab-grid">
              {labNotes.map((lab) => (
                <article className="lab-card" key={lab.code}>
                  <div className="lab-head">
                    <span className="lab-code">{lab.code}</span>
                    <span className="lab-tag">{lab.tag}</span>
                  </div>
                  {lab.image ? (
                    <button
                      type="button"
                      className="lab-shot"
                      onClick={() => setLightbox(lab.image)}
                      aria-label={`放大查看 ${lab.title} 截图`}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={lab.image} alt={`${lab.title} 实验截图`} loading="lazy" />
                      <span className="zoom-hint">点击放大</span>
                    </button>
                  ) : (
                    <div className="lab-placeholder" aria-label={`${lab.title} 截图位，待补充`}>
                      <span className="ph-frame" aria-hidden="true"></span>
                      <span className="ph-text">截图待补充</span>
                    </div>
                  )}
                  <div className="lab-meta">
                    <h3>{lab.title}</h3>
                    <p>{lab.desc}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="certs" className="section" aria-labelledby="certs-title">
          <div className="container">
            <h2 id="certs-title" className="section-title">证书与资质</h2>
            <div className="cert-grid">
              {certifications.map((cert) => (
                <article className="cert-card" key={cert.name}>
                  <button
                    type="button"
                    className="cert-thumb"
                    onClick={() => setLightbox(cert.image)}
                    aria-label={`放大查看 ${cert.name} 证书`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={cert.image} alt={cert.name} loading="lazy" />
                    <span className="zoom-hint">点击查看大图</span>
                  </button>
                  <div className="cert-info">
                    <span className="cert-badge">已获得</span>
                    <h3>{cert.name}</h3>
                    <dl className="cert-meta">
                      <div><dt>颁发</dt><dd>{cert.issuer}</dd></div>
                      <div><dt>日期</dt><dd>{cert.date}</dd></div>
                      <div><dt>备注</dt><dd>{cert.detail}</dd></div>
                    </dl>
                    {cert.verify && (
                      <a
                        className="cert-verify"
                        href={cert.verify}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        官方验证 ↗
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="education" className="section" aria-labelledby="education-title">
          <div className="container">
            <h2 id="education-title" className="section-title">教育经历</h2>
            <article className="edu-card">
              <div className="edu-head">
                <h3>{education.school}</h3>
                <span className="edu-period">{education.period}</span>
              </div>
              <p className="edu-major">{education.major}</p>
              <p>{education.courses}</p>
              <p className="edu-note">{education.note}</p>
            </article>
          </div>
        </section>

        <section id="life" className="section" aria-labelledby="life-title">
          <div className="container">
            <h2 id="life-title" className="section-title">生活一角</h2>
            <div className="life-grid">
              <div className="life-copy">
                <p className="life-line">球场上的冠军，</p>
                <p className="life-line">和机房里的耐心，</p>
                <p className="life-line life-accent">是同一个人的两面。</p>
                <p className="life-note">喜欢篮球，喜欢流汗后那种痛快的踏实感。保持运动的习惯，也保持把事情做好的劲头——这两件事，其实是一回事。</p>
                <div className="life-tags">
                  <span>篮球</span>
                  <span>校内赛冠军</span>
                  <span>保持热爱</span>
                </div>
              </div>
              <button
                type="button"
                className="life-photo"
                onClick={() => setLightbox("/images/daily-basketball.webp")}
                aria-label="放大查看篮球获奖照片"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/images/daily-basketball.webp" alt="篮球场上手捧冠军奖杯" loading="lazy" />
                <span className="zoom-hint">点击放大</span>
              </button>
            </div>
          </div>
        </section>

        <section id="contact" className="section section-soft" aria-labelledby="contact-title">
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

      {lightbox && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="图片预览"
          onClick={() => setLightbox(null)}
        >
          <button
            type="button"
            className="lightbox-close"
            onClick={() => setLightbox(null)}
            aria-label="关闭预览"
          >
            ×
          </button>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={lightbox} alt="预览大图" onClick={(e) => e.stopPropagation()} />
          <p className="lightbox-hint">点击空白处或 × 关闭</p>
        </div>
      )}
    </>
  );
}
