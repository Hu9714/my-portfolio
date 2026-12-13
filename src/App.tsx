import { useEffect, useState } from "react";
import { X } from "lucide-react";

type Delay = React.CSSProperties;

const SECTIONS = [
  { id: "skills", label: "技能" },
  { id: "cloud", label: "云平台" },
  { id: "projects", label: "项目" },
  { id: "certs", label: "证书" },
  { id: "life", label: "生活" },
  { id: "contact", label: "联系" },
];

const SKILL_GROUPS = [
  {
    code: "01",
    title: "系统与基础",
    desc: "Linux 根基与自动化",
    items: [
      ["Linux 系统与运维", "环境搭建 / 日志查看 / 进程与网络排查"],
      ["Shell / Ansible", "脚本基础与自动化配置管理"],
      ["红帽 Linux 认证", "RHCSA 已持有"],
    ],
  },
  {
    code: "02",
    title: "容器与编排",
    desc: "云原生部署能力",
    items: [
      ["Docker", "镜像构建 / 容器运行 / 端口与数据卷"],
      ["Kubernetes", "Pod / Deployment / Service / ConfigMap"],
    ],
  },
  {
    code: "03",
    title: "数据与中间件",
    desc: "数据链路与存储",
    items: [
      ["Redis / MySQL", "数据结构与持久化 / SQL 与索引优化"],
      ["Kafka / Spark Streaming", "消息队列与流式数据处理基础"],
      ["Python / Git / WSL", "开发基础与工具链"],
    ],
  },
];

const PROJECTS = [
  {
    title: "容器化网页留言板",
    demo: "http://39.107.123.254/",
    description:
      "Flask 做后端业务、Redis 存留言数据、Nginx 反向代理对外提供访问。先用 docker run 手动部署，再用 Docker Compose 单机编排；部署后继续迭代新增业务功能，完整走过容器镜像、自定义网络、数据卷，以及开发与生产环境的差异。最后部署到阿里云 ECS，公网可访问。",
    flow: [
      ["业务", "Flask + Redis + Nginx"],
      ["部署", "docker run → Compose 编排"],
      ["上线", "阿里云 ECS · 公网可访问"],
    ],
    tags: ["Flask", "Redis", "Nginx", "Docker", "Compose", "阿里云"],
    images: [
      { src: "/images/messageboard-deploy.webp", alt: "Docker Compose 部署留言板：容器运行状态与自定义网络" },
    ],
  },
];

const CLOUD_PLATFORMS = [
  {
    name: "AWS",
    desc: "VPC 网络规划，配置公有与私有子网。",
    tag: "Amazon Web Services",
    image: "/images/aws-vpc.webp",
  },
  {
    name: "阿里云",
    desc: "ECS 服务器部署，公网访问，留言板上线。",
    tag: "Alibaba Cloud",
    image: "/images/aliyun-ecs.png",
  },
];

const LIFE_GALLERY = [
  { src: "/images/daily-basketball.webp", alt: "篮球场上手捧冠军奖杯" },
  { src: "/images/life-seaside.webp", alt: "海边卫衣照" },
  { src: "/images/life-dog.webp", alt: "街头与小狗合影" },
  { src: "/images/life-fuzhou.webp", alt: "福州街景留影" },
  { src: "/images/life-hongkong.webp", alt: "香港星光大道留影" },
  { src: "/images/life-mirror.webp", alt: "潮牌店自拍" },
  { src: "/images/life-street.webp", alt: "街头雕塑前留影" },
  { src: "/images/life-gym.webp", alt: "健身房自拍" },
];

const CERTS = [
  { name: "RHCSA 红帽认证系统管理员", year: "2026", image: "/images/rhcsa-cert.png" },
  { name: "全国大学生数学竞赛 国家三等奖", year: "2025", image: "/images/award-math-national-3rd.jpg" },
  { name: "全国大学生数学竞赛 省二等奖", year: "2025", image: "/images/award-math-province-2nd.jpg" },
  { name: "大连市数学竞赛 市三等奖", year: "2025", image: "/images/award-math-city-3rd.jpg" },
];

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            observer.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

function SectionTitle({ index, children }: { index: string; children: React.ReactNode }) {
  return (
    <div className="reveal mb-12">
      <div className="mono mb-3 text-xs tracking-[0.2em] text-[#181b20]/45">{index}</div>
      <h2 className="font-hn text-4xl font-medium tracking-tight sm:text-6xl">{children}</h2>
      <div className="hairline mt-6" />
    </div>
  );
}

export default function App() {
  const [open, setOpen] = useState(false);
  const [lightbox, setLightbox] = useState<string | null>(null);
  useReveal();

  useEffect(() => {
    document.body.style.overflow = open || lightbox ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open, lightbox]);

  return (
    <main className="min-h-screen bg-[#f4f3ef] text-[#181b20]">
      {/* ============ HERO ============ */}
      <section className="relative flex min-h-[100dvh] w-full flex-col justify-center overflow-hidden pt-28 pb-20">
        {/* giant background marquee */}
        <div className="anim-fade-up pointer-events-none absolute inset-x-0 top-[22vh] z-0 overflow-hidden [animation-delay:500ms]">
          <div className="marquee flex w-max whitespace-nowrap font-hn text-[16vh] leading-none text-[#181b20]/[0.06] sm:text-[22vh]">
            <span className="pr-[6vw]">胡宏励 &mdash; 运维工程师&nbsp;</span>
            <span className="pr-[6vw]">胡宏励 &mdash; 运维工程师&nbsp;</span>
          </div>
        </div>

        <div className="relative z-10 mx-auto w-full max-w-5xl px-6 sm:px-10">
          {/* 标语：两行各自独立，用 clamp 让每行完整不折 */}
          <p className="mono anim-fade-up mb-5 text-xs tracking-[0.2em] text-[#181b20]/65 [animation-delay:700ms]">
            AVAILABLE · 寻找实习机会
          </p>
          <h1 className="anim-fade-up font-hn font-medium leading-[1.15] tracking-tight [animation-delay:800ms] text-[clamp(1.75rem,7vw,4.5rem)]">
            <span className="block whitespace-nowrap">专注运维与 SRE</span>
            <span className="block whitespace-nowrap">让系统稳定可靠地运行</span>
          </h1>

          <div className="mt-12 grid grid-cols-1 items-center gap-10 sm:grid-cols-[1.3fr_0.7fr]">
            {/* left: education + status */}
            <div>
              <div className="anim-fade-up border-l-2 border-[#181b20]/30 pl-5 [animation-delay:900ms]">
                <p className="font-hn text-xl font-medium sm:text-2xl">大连海洋大学</p>
                <div className="mono mt-2 flex flex-wrap gap-x-6 gap-y-1 text-xs text-[#181b20]/60">
                  <span>数据科学与大数据技术</span>
                  <span>大三在读</span>
                  <span>28 届毕业生</span>
                </div>
              </div>
              <div className="mono anim-fade-up mt-8 flex flex-wrap gap-x-8 gap-y-2 text-xs text-[#181b20]/55 [animation-delay:1000ms]">
                <span>BASE&nbsp; 大连</span>
                <span>FOCUS&nbsp; Linux · K8s · 云平台</span>
                <span>CERT&nbsp; RHCSA ✓</span>
              </div>
            </div>

            {/* right: portrait */}
            <div className="anim-rise-in flex justify-center sm:justify-end [animation-delay:300ms]">
              <div className="relative w-40 sm:w-56">
                <div className="absolute -inset-3 border border-[#181b20]/15" />
                <img
                  src="/images/avatar.webp"
                  alt="胡宏励证件照"
                  className="relative w-full object-cover grayscale-[15%]"
                />
                <div className="mono absolute -bottom-5 left-0 bg-[#f4f3ef] px-2 py-1 text-[10px] tracking-wider text-[#181b20]/60">
                  hulongli / 2026
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="anim-line hairline absolute inset-x-6 bottom-8 origin-left [animation-delay:1200ms] sm:inset-x-10" />
      </section>

      {/* ============ HEADER / NAV ============ */}
      <header className="fixed inset-x-0 top-0 z-30 flex items-start justify-between px-6 pt-6 sm:px-10 sm:pt-8">
        <a href="#top" className="anim-fade-up font-hn text-lg tracking-wide [animation-delay:800ms]">
          胡宏励
        </a>
        <nav className="anim-fade-up hidden gap-8 text-sm text-[#181b20]/75 sm:flex [animation-delay:900ms]">
          {SECTIONS.map((s) => (
            <a key={s.id} href={`#${s.id}`} className="transition-opacity duration-300 hover:opacity-50">
              {s.label}
            </a>
          ))}
        </nav>
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="打开菜单"
          className={`anim-fade-up relative z-50 flex h-10 w-10 items-center justify-center sm:hidden [animation-delay:900ms] ${
            open ? "hamburger-open" : ""
          }`}
        >
          <span className="relative block h-4 w-6">
            <span className="bar-top absolute left-0 top-0 block h-px w-6 bg-[#181b20]" />
            <span className="bar-middle absolute left-0 top-1/2 block h-px w-6 bg-[#181b20]" />
            <span className="bar-bottom absolute bottom-0 left-0 block h-px w-6 bg-[#181b20]" />
          </span>
        </button>
      </header>

      {/* ============ SKILLS ============ */}
      <section id="skills" className="px-6 py-24 sm:px-10 sm:py-32">
        <div className="mx-auto max-w-5xl">
          <SectionTitle index="01 / SKILLS">专业技能</SectionTitle>
          <div className="grid gap-x-10 gap-y-14 sm:grid-cols-2">
            {SKILL_GROUPS.map((g) => (
              <div key={g.code} className="reveal">
                <div className="mb-5 flex items-baseline gap-4">
                  <span className="mono text-sm text-[#181b20]/45">{g.code}</span>
                  <h3 className="font-hn text-2xl font-medium">{g.title}</h3>
                </div>
                <p className="mono mb-6 text-xs text-[#181b20]/45">{g.desc}</p>
                <div className="hairline mb-2" />
                {g.items.map(([name, detail]) => (
                  <div key={name} className="flex flex-col gap-1 border-b border-[#181b20]/10 py-4">
                    <span className="mono text-sm">{name}</span>
                    <span className="text-sm text-[#181b20]/55">{detail}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ CLOUD ============ */}
      <section id="cloud" className="px-6 py-24 sm:px-10 sm:py-32">
        <div className="mx-auto max-w-5xl">
          <SectionTitle index="02 / CLOUD PLATFORMS">云平台实践</SectionTitle>
          <p className="reveal mb-10 text-base text-[#181b20]/70">
            在 AWS 与阿里云上动手配置网络与服务器，把服务真正部署到公网。
          </p>
          <div className="grid gap-10 sm:grid-cols-2">
            {CLOUD_PLATFORMS.map((cloud) => (
              <article key={cloud.name} className="reveal">
                <button
                  type="button"
                  onClick={() => setLightbox(cloud.image)}
                  className="group relative block w-full overflow-hidden border border-[#181b20]/18 bg-[#181b20]/5"
                  aria-label={`放大查看 ${cloud.name} 控制台截图`}
                >
                  <img src={cloud.image} alt={`${cloud.name} 控制台`} loading="lazy" className="aspect-[16/10] w-full object-cover object-top" />
                  <span className="mono absolute bottom-3 right-3 bg-[#181b20]/80 px-2 py-1 text-[10px] text-[#f4f3ef] opacity-0 transition-opacity group-hover:opacity-100">放大 ↗</span>
                </button>
                <div className="mt-5 flex items-baseline justify-between gap-4">
                  <h3 className="font-hn text-2xl font-medium">{cloud.name}</h3>
                  <span className="mono text-xs text-[#181b20]/45">{cloud.tag}</span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[#181b20]/65">{cloud.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ============ PROJECTS ============ */}
      <section id="projects" className="px-6 py-24 sm:px-10 sm:py-32">
        <div className="mx-auto max-w-5xl">
          <SectionTitle index="03 / PROJECTS">项目经历</SectionTitle>
          <div className="space-y-20">
            {PROJECTS.map((p, pi) => (
              <article key={p.title} className="reveal">
                <div className="mb-5 flex flex-wrap items-center gap-4">
                  <h3 className="font-hn text-2xl font-medium sm:text-3xl">{p.title}</h3>
                  {p.demo && (
                    <a
                      href={p.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group ml-auto inline-flex items-center gap-2 border-b border-[#181b20]/50 pb-1 font-hn text-sm font-medium text-[#181b20] transition-colors hover:border-[#181b20]"
                    >
                      访问在线项目
                      <span className="text-base transition-transform group-hover:translate-x-1">↗</span>
                    </a>
                  )}
                </div>
                <p className="max-w-3xl text-base leading-relaxed text-[#181b20]/75">{p.description}</p>
                {p.flow.length > 0 && (
                  <div className="my-8 flex flex-wrap gap-x-10 gap-y-4 border-y border-[#181b20]/18 py-5">
                    {p.flow.map(([k, v]) => (
                      <div key={k} className="flex items-baseline gap-3">
                        <span className="mono text-xs text-[#181b20]/45">{k}</span>
                        <span className="text-sm">{v}</span>
                      </div>
                    ))}
                  </div>
                )}
                <div className="mb-6 flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <span key={t} className="mono border border-[#181b20]/18 px-2.5 py-1 text-xs text-[#181b20]/55">{t}</span>
                  ))}
                </div>
                <div className="grid gap-4 grid-cols-[repeat(auto-fit,minmax(280px,1fr))]">
                  {p.images.map((img) => (
                    <button
                      key={img.src}
                      type="button"
                      onClick={() => setLightbox(img.src)}
                      className="group relative overflow-hidden border border-[#181b20]/18 bg-[#181b20]/5"
                      aria-label={`放大查看 ${img.alt}`}
                    >
                      <img src={img.src} alt={img.alt} loading="lazy" className="aspect-video w-full object-cover object-top" />
                      <span className="mono absolute bottom-3 right-3 bg-[#181b20]/80 px-2 py-1 text-[10px] opacity-0 transition-opacity group-hover:opacity-100">放大 ↗</span>
                    </button>
                  ))}
                </div>
                <div className="mono mt-3 text-xs text-[#181b20]/30">{String(pi + 1).padStart(2, "0")}</div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ============ CERTS ============ */}
      <section id="certs" className="px-6 py-24 sm:px-10 sm:py-32">
        <div className="mx-auto max-w-5xl">
          <SectionTitle index="04 / CERTIFICATIONS">证书与资质</SectionTitle>
          <div className="grid gap-6 sm:grid-cols-2">
            {CERTS.map((c) => (
              <article key={c.name} className="reveal border border-[#181b20]/18 p-4">
                <button
                  type="button"
                  onClick={() => setLightbox(c.image)}
                  className="group relative flex h-56 w-full items-center justify-center overflow-hidden bg-[#181b20]/[0.04]"
                  aria-label={`放大查看 ${c.name}`}
                >
                  <img src={c.image} alt={c.name} loading="lazy" className="h-full w-full object-contain" />
                  <span className="mono absolute bottom-3 right-3 bg-[#181b20]/80 px-2 py-1 text-[10px] text-[#f4f3ef] opacity-0 transition-opacity group-hover:opacity-100">放大 ↗</span>
                </button>
                <div className="mt-4 flex items-baseline justify-between gap-4">
                  <h3 className="text-sm font-medium leading-snug">{c.name}</h3>
                  <span className="mono shrink-0 text-xs text-[#181b20]/45">{c.year}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ============ LIFE ============ */}
      <section id="life" className="px-6 py-24 sm:px-10 sm:py-32">
        <div className="mx-auto max-w-5xl">
          <SectionTitle index="05 / LIFE">生活一角</SectionTitle>
          <div className="reveal">
            <p className="font-hn text-3xl leading-snug sm:text-5xl">运动让我充满活力</p>
            <p className="font-hn text-3xl leading-snug sm:text-5xl">笑容让我更好相处</p>
            <div className="mono mt-8 flex flex-wrap gap-2 text-xs text-[#181b20]/55">
              <span className="border border-[#181b20]/18 px-3 py-1.5">健身</span>
              <span className="border border-[#181b20]/18 px-3 py-1.5">元气满满</span>
              <span className="border border-[#181b20]/18 px-3 py-1.5">真诚随和</span>
            </div>
          </div>

          {/* 生活照片墙：自动左右无缝滚动，hover 暂停 */}
          <div className="reveal photo-marquee-viewport mt-12 overflow-hidden">
            <div className="photo-marquee-track flex w-max">
              {[...LIFE_GALLERY, ...LIFE_GALLERY].map((photo, i) => (
                <button
                  key={`${photo.src}-${i}`}
                  type="button"
                  onClick={() => setLightbox(photo.src)}
                  className="group relative mr-3 block w-48 shrink-0 overflow-hidden border border-[#181b20]/18 sm:w-60"
                  aria-label={`放大查看 ${photo.alt}`}
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    className="aspect-[3/4] w-full object-cover"
                  />
                  <span className="mono absolute bottom-2 right-2 bg-[#181b20]/80 px-2 py-1 text-[10px] text-[#f4f3ef] opacity-0 transition-opacity group-hover:opacity-100">放大 ↗</span>
                </button>
              ))}
            </div>
          </div>
          <p className="mono mt-4 text-center text-[10px] tracking-widest text-[#181b20]/35">— 悬停暂停 · 点击放大 —</p>
        </div>
      </section>

      {/* ============ CONTACT ============ */}
      <section id="contact" className="px-6 py-24 sm:px-10 sm:py-32">
        <div className="mx-auto max-w-5xl">
          <SectionTitle index="06 / CONTACT">联系我</SectionTitle>
          <p className="reveal mb-10 text-lg text-[#181b20]/75">欢迎交流运维、SRE 与数据处理相关的话题。</p>
          <div className="reveal grid gap-4 sm:grid-cols-3">
            <a href="mailto:599336220@qq.com" className="border border-[#181b20]/18 p-6 transition-colors hover:border-[#181b20]/70">
              <div className="mono mb-2 text-xs text-[#181b20]/45">EMAIL</div>
              <div className="text-sm break-all">599336220@qq.com</div>
            </a>
            <a href="tel:13755259714" className="border border-[#181b20]/18 p-6 transition-colors hover:border-[#181b20]/70">
              <div className="mono mb-2 text-xs text-[#181b20]/45">PHONE</div>
              <div className="text-sm">13755259714</div>
            </a>
            <a href="https://github.com/Hu9714" target="_blank" rel="noopener noreferrer" className="border border-[#181b20]/18 p-6 transition-colors hover:border-[#181b20]/70">
              <div className="mono mb-2 text-xs text-[#181b20]/45">GITHUB</div>
              <div className="text-sm">github.com/Hu9714 ↗</div>
            </a>
          </div>
        </div>
      </section>

      {/* ============ FOOTER ============ */}
      <footer className="px-6 pb-10 pt-16 sm:px-10">
        <div className="hairline mb-6" />
        <div className="flex flex-col gap-2 text-sm text-[#181b20]/55 sm:flex-row sm:justify-between">
          <p>Visuals Composer · Digital Crafter · Obsessed by The Office</p>
          <p className="mono text-xs">© 2026 胡宏励 · Built with intention</p>
        </div>
      </footer>

      {/* ============ MOBILE DRAWER ============ */}
      <div className={`sm:hidden ${open ? "" : "pointer-events-none"}`}>
        <div onClick={() => setOpen(false)} className={`drawer-backdrop fixed inset-0 z-40 bg-[#181b20]/50 backdrop-blur-sm ${open ? "opacity-100" : "opacity-0"}`} />
        <div className={`drawer-panel fixed right-0 top-0 z-40 h-full w-[80%] max-w-sm overflow-y-auto bg-[#f4f3ef] px-8 py-10 ${open ? "translate-x-0" : "translate-x-full"}`}>
          <div className="mt-16">
            <p className={`drawer-link mono text-xs uppercase tracking-[0.2em] text-[#181b20]/45 ${open ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"}`} style={{ transitionDelay: open ? "250ms" : "0ms" } as Delay}>Site Index</p>
            <nav className="mt-6 flex flex-col gap-3">
              {SECTIONS.map((s, i) => (
                <a key={s.id} href={`#${s.id}`} onClick={() => setOpen(false)} className={`drawer-link font-hn text-4xl ${open ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"}`} style={{ transitionDelay: open ? `${300 + i * 80}ms` : "0ms" } as Delay}>{s.label}</a>
              ))}
            </nav>
            <p className={`drawer-link mono mt-14 text-xs uppercase tracking-[0.2em] text-[#181b20]/45 ${open ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"}`} style={{ transitionDelay: open ? "500ms" : "0ms" } as Delay}>Find Me</p>
            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
              <a href="mailto:599336220@qq.com" className={`drawer-link text-sm ${open ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"}`} style={{ transitionDelay: open ? "550ms" : "0ms" } as Delay}>Email</a>
              <a href="https://github.com/Hu9714" target="_blank" rel="noopener noreferrer" className={`drawer-link text-sm ${open ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"}`} style={{ transitionDelay: open ? "610ms" : "0ms" } as Delay}>GitHub</a>
              <a href="tel:13755259714" className={`drawer-link text-sm ${open ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"}`} style={{ transitionDelay: open ? "670ms" : "0ms" } as Delay}>Phone</a>
            </div>
          </div>
        </div>
        <button type="button" onClick={() => setOpen(false)} aria-label="关闭菜单" className={`drawer-close absolute right-6 top-6 z-50 text-[#181b20] ${open ? "rotate-0 opacity-100 [transition-delay:300ms]" : "rotate-90 opacity-0"}`}>
          <X size={26} strokeWidth={1.5} />
        </button>
      </div>

      {/* ============ LIGHTBOX ============ */}
      {lightbox && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-[#f4f3ef]/95 p-6 backdrop-blur-sm" onClick={() => setLightbox(null)} role="dialog" aria-modal="true" aria-label="图片预览">
          <button type="button" onClick={() => setLightbox(null)} aria-label="关闭预览" className="absolute right-6 top-6 text-[#181b20]">
            <X size={26} strokeWidth={1.5} />
          </button>
          <img src={lightbox} alt="预览大图" onClick={(e) => e.stopPropagation()} className="max-h-[85vh] max-w-full object-contain" />
          <p className="mono absolute bottom-6 text-xs text-[#181b20]/45">点击空白处关闭</p>
        </div>
      )}
    </main>
  );
}
