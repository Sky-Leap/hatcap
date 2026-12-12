"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Menu,
  Plus,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";
import { AqrosProjectDetail } from "./aqros-project-detail";
import { MusicAlbumPlayer, MusicImageButton } from "./music-album-player";
import { WebsiteFaq } from "./website-faq";
import { ThemeToggle } from "./theme-toggle";
import { HeroSlides, type HeroSlide } from "./hero-slides";
import { HomeFilm } from "./home-film";
import type { AqrosProject } from "./aqros-project-data";

const nav = [
  { label: "Studio", href: "/studio" },
  { label: "Work", href: "/work" },
  { label: "Journal", href: "/journal" },
  { label: "Reading", href: "/reading" },
  { label: "Archive", href: "/archive" },
  { label: "Pricing", href: "/pricing" },
];

type JournalPreview = { slug: string; title: string; description: string };

function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <header
      className="site-header"
      onKeyDown={(event) => {
        if (event.key === "Escape") setMenuOpen(false);
      }}
    >
      <Link
        href="/"
        className="wordmark"
        aria-label="HatCap Studio home"
        onClick={() => setMenuOpen(false)}
      >
        <span className="brand-mark">
          HC<span>®</span>
        </span>
        <span>
        <span className="wordmark-dot"></span>
        </span>
      </Link>
      <div className="header-note">
        <br />
      </div>
      <nav
        id="main-navigation"
        className={menuOpen ? "main-nav nav-open" : "main-nav"}
        aria-label="Main navigation"
      >
        {nav.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            aria-current={
              pathname === item.href || pathname.startsWith(`${item.href}/`)
                ? "page"
                : undefined
            }
            onClick={() => setMenuOpen(false)}
          >
            {item.label}
          </Link>
        ))}
        <Link className="nav-contact" href="mailto:hello@arqos.studio">
          Let&apos;s talk <ArrowUpRight size={14} />
        </Link>
      </nav>
      <div className="header-actions">
        <ThemeToggle />
        <button
          type="button"
          className="menu-toggle"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-controls="main-navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <div>
          <span className="eyebrow">Have a good one in mind?</span>
          <a className="footer-big" href="mailto:hello@arqos.studio">
            Let&apos;s make
            <br />
            it matter <ArrowUpRight />
          </a>
        </div>
        <div className="footer-aside">
          <p>We partner with people building what comes next.</p>
          <a href="mailto:hello@arqos.studio">
            hello@arqos.studio <ArrowUpRight size={14} />
          </a>
          <Link href="/archive">
            Explore the archive <ArrowUpRight size={14} />
          </Link>
          <a href="https://www.instagram.com/" target="_blank" rel="noreferrer">
            Instagram <ArrowUpRight size={14} />
          </a>
        </div>
      </div>
      <div className="footer-bottom">
        <Link href="/" className="wordmark">
          <span className="brand-mark">
            HC<span>®</span>
          </span>
          <span>
            HatCap<span className="wordmark-dot">.</span>
          </span>
        </Link>
        <span>Independent by design. Intelligent by nature.</span>
        <span>© HatCap Studio 2026</span>
      </div>
    </footer>
  );
}

export function Ticker() {
  return (
    <div
      className="ticker"
      aria-label="Brand, product, and digital experiences"
    >
      <div className="ticker-track" aria-hidden="true">
        {Array.from({ length: 4 }, (_, i) => (
          <span key={i}>
            MAKE WHAT&apos;S NEXT <i>✳</i> THINK IN SYSTEMS <i>✳</i> STAY HUMAN{" "}
            <i>✳</i> DESIGN FOR TOMORROW <i>✳</i>
          </span>
        ))}
      </div>
    </div>
  );
}

function ProjectGrid({
  projects,
  limit,
}: {
  projects: AqrosProject[];
  limit?: number;
}) {
  return (
    <div className="project-grid">
      {projects.slice(0, limit).map((project, i) => (
        <article
          className={`project-card project-${project.color}`}
          key={project.slug}
        >
          <div className="project-image">
            <Link href={`/work/${project.slug}`} aria-label={`View ${project.name} project`}>
              <img
                src={project.image}
                alt={`${project.name} selected studio work`}
                loading={i > 1 ? "lazy" : "eager"}
              />
              <span className="image-arrow">
                <ArrowUpRight />
              </span>
              <span className="project-number">
                {String(i + 1).padStart(2, "0")} /{" "}
                {String(projects.length).padStart(2, "0")}
              </span>
            </Link>
            <MusicImageButton trackIndex={0} />
          </div>
          <div className="project-meta">
            <h3><Link href={`/work/${project.slug}`}>{project.name}</Link></h3>
            <span>{project.type}</span>
          </div>
          <Link href={`/work/${project.slug}`} className="project-view">
            View project <ArrowUpRight size={14} aria-hidden="true" />
          </Link>
        </article>
      ))}
    </div>
  );
}

type FilmPreview = {
  slug: string;
  title: string;
  description: string;
  cover: string;
  coverAlt: string;
};

function Home({
  projects,
  journal,
  films,
}: {
  projects: AqrosProject[];
  journal: JournalPreview[];
  films: FilmPreview[];
}) {
  const heroSlides: HeroSlide[] = [
    {
      src: "/aqros-assets/images/gAOqQ7ashqfpKB5NgxNSCeq2ncc.width_4796_height_4032.webp",
      alt: "Portrait wearing an immersive design headset",
      variant: "photo",
    },
    {
      src: "/aqros-assets/images/t6x4O3L4nPLO98SgFEaoOlGt4.width_2948_height_670.webp",
      alt: "",
      variant: "wordmark",
    },
  ];

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, []);

  return (
    <>
      <section className="hero reference-hero" aria-label="HatCap Studio featured work">
        <div className="reference-hero-photo" aria-hidden="true">
          <HeroSlides slides={heroSlides} />
        </div>
        <div className="reference-hero-content">
          <span className="eyebrow">HATCAP® / INDEPENDENT CREATIVE STUDIO</span>
          <div className="reference-hero-copy">
            <h1>
              AI-Driven Studio<span className="registered-mark">®</span>
            </h1>
            <p>
              It&apos;s not just a studio.
              <br />
              It&apos;s a design intelligence lab.
            </p>
            <button
              className="hero-demo-button"
              type="button"
              onClick={() => document.querySelector<HTMLButtonElement>(".starter-launcher")?.click()}
            >
              Try the AI project starter <ArrowUpRight size={16} aria-hidden="true" />
            </button>
          </div>
        </div>
        <a
          href="#intro"
          className="reference-scroll"
          aria-label="Scroll to introduction"
        >
          <ArrowDown />
        </a>
      </section>
      <Ticker />
      <section className="intro section-pad" id="intro">
        <div className="section-kicker">
          <span>01 / ABOUT US</span>
          <span>HATCAP® — 2025</span>
        </div>
        <div className="intro-grid">
          <h2>
            Empowered by AI.
            <br />
            <span className="serif-italic">Driven by human vision.</span>
          </h2>
          <div className="intro-copy">
            <p className="lead">
              A design intelligence lab for what&apos;s next.
            </p>
            <p>
              We specialize in delivering digital products — intelligently
              optimized through AI. Strategy, technology, and human vision come
              together to make ambitious ideas useful, clear, and impossible to
              ignore.
            </p>
            <Link className="text-link" href="/studio">
              A little more about us <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
      <section className="work-section section-pad">
        <div className="section-kicker">
          <span>02 / SELECTED WORK</span>
          <Link href="/work">
            ALL PROJECTS <ArrowUpRight size={14} />
          </Link>
        </div>
        <ProjectGrid projects={projects} limit={3} />
      </section>
      <HomeFilm films={films} />
      <section className="services-section section-pad">
        <div className="section-kicker">
          <span>04 / WHAT WE DO</span>
          <span>THOUGHTFULLY, END TO END</span>
        </div>
        <div className="services-head">
          <div className="services-copy">
            <h2>
              Good thinking.
              <br />
              <span className="serif-italic">Better making.</span>
            </h2>
            <p>
              Strategy meets craft, sharpened by intelligent tools and good
              questions.
            </p>
          </div>
          <div className="services-feature-link">
            <span className="services-feature-image">
              <Link href="/work" aria-label="View selected work">
                <img
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/OxHNHx8HXIynYlFKTd7VqBfHxyo.width_6003_height_3169-I84vXFFcoPNQ4P7LKfK0AI4RS9USaO.webp"
                  alt="Overhead view of a black sports car in dramatic crimson studio lighting"
                  loading="lazy"
                />
              </Link>
              <MusicImageButton trackIndex={0} />
            </span>
            <Link className="services-feature-caption" href="/work">
              <span>VIEW SELECTED WORK</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
               <div className="service-list">
          {[
            [
              "01",
              "Brand identity",
              "Strategy, naming, visual systems",
              "/studio/strategy-and-identity",
            ],
            [
              "02",
              "AI product design",
              "Research, UX, interface, prototyping",
              "/studio/creative-intelligence",
            ],
            [
              "03",
              "Web design & development",
              "Digital flagships, e-commerce, experiences",
              "/studio/digital-experiences",
            ],
            [
              "04",
              "Creative automation",
              "Custom AI workflows, tools, and systems",
              "/studio/creative-intelligence",
            ],
          ].map(([n, title, desc, href]) => (
            <Link href={href} className="service-row" key={n}>
              <span>{n}</span>
              <h3>{title}</h3>
              <p>{desc}</p>
              <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
          ))}
        </div>
      </section>
      <section className="manifesto">
        <div className="manifesto-inner">
          <span className="eyebrow">A NOTE ON THE PROCESS</span>
          <p>
            Technology can make more.
            <br />
            <span className="serif-italic">People make it mean something.</span>
          </p>
          <span className="manifesto-star">✳</span>
        </div>
      </section>
      <section className="journal-preview section-pad">
        <div className="section-kicker">
          <span>05 / FIELD NOTES</span>
          <Link href="/journal">
            VISIT THE JOURNAL <ArrowUpRight size={14} />
          </Link>
        </div>
        <div className="journal-rows">
          {journal.slice(0, 3).map((entry, i) => (
            <Link
              href={`/journal/${entry.slug}`}
              className="journal-row"
              key={entry.slug}
            >
              <span className="journal-num">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3>{entry.title}</h3>
                <p>{entry.description}</p>
              </div>
              <ArrowUpRight className="row-arrow" />
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}

function Work({ projects }: { projects: AqrosProject[] }) {
  return (
    <>
      <section className="page-hero work-hero">
        <span className="eyebrow">THE PORTFOLIO / 2023 — 2026</span>
        <h1>
          Work that
          <br />
          <span className="serif-italic">moves things.</span>
        </h1>
        <p>
          A few collaborations for ambitious teams. Built with curiosity, care,
          and an eye on what&apos;s next.
        </p>
      </section>
      <section className="section-pad work-page">
        <div className="section-kicker">
          <span>SELECTED PROJECTS</span>
          <span>{String(projects.length).padStart(2, "0")} PROJECTS</span>
        </div>
        <ProjectGrid projects={projects} />
      </section>
    </>
  );
}

function Pricing() {
  const plans = [
    {
      name: "Essential",
      price: "2,999",
      desc: "A considered starting point for new ideas.",
      items: [
        "Brand foundation",
        "Core visual identity",
        "Launch-ready toolkit",
      ],
    },
    {
      name: "Signature",
      price: "5,999",
      desc: "A complete identity built to move with you.",
      items: [
        "Strategy & positioning",
        "Full brand identity",
        "Digital experience design",
        "Brand guidelines",
      ],
    },
    {
      name: "Future-ready",
      price: "9,999",
      desc: "A connected system for ambitious teams.",
      items: [
        "Everything in Signature",
        "AI product experience",
        "Custom workflow design",
        "90-day creative partnership",
      ],
    },
  ];
  return (
    <>
      <section className="page-hero pricing-hero">
        <span className="eyebrow">INVESTMENT / 2026</span>
        <h1>
          Good work.
          <br />
          <span className="serif-italic">Clear value.</span>
        </h1>
        <p>
          Thoughtful scopes, straightforward pricing. Every project starts with
          a conversation about what you actually need.
        </p>
      </section>
      <section className="section-pad pricing-grid-wrap">
        <div className="section-kicker">
          <span>WAYS TO WORK TOGETHER</span>
          <span>USD / PROJECT STARTING POINT</span>
        </div>
        <div className="pricing-grid">
          {plans.map((plan, i) => (
            <article
              className={`price-card ${i === 1 ? "price-featured" : ""}`}
              key={plan.name}
            >
              <span className="price-index">0{i + 1} / ENGAGEMENT</span>
              <h2>{plan.name}</h2>
              <p className="price-desc">{plan.desc}</p>
              <div className="price-number">
                <span>$</span>
                {plan.price}
                <small> / project</small>
              </div>
              <div className="price-features">
                {plan.items.map((item) => (
                  <div key={item}>
                    <span>+</span>
                    {item}
                  </div>
                ))}
              </div>
              <a
                href={`mailto:hello@arqos.studio?subject=${encodeURIComponent(`Let's discuss ${plan.name}`)}`}
                className="price-cta"
              >
                Start a conversation <ArrowUpRight size={16} />
              </a>
            </article>
          ))}
        </div>
        <div className="pricing-note">
          <span>*</span>
          <p>
            Every collaboration is different. Pricing shown is a starting point;
            final scope and investment are tailored together. Need something
            in-between?{" "}
            <a href="mailto:hello@arqos.studio">
              Tell us what you&apos;re imagining.
            </a>
          </p>
        </div>
      </section>
      <section className="section-pad pricing-visuals" aria-labelledby="pricing-visuals-title">
        <div className="section-kicker">
          <span id="pricing-visuals-title">A FEW THINGS WE MAKE</span>
          <span>IMAGE STUDIES / 09</span>
        </div>
        <div className="pricing-visual-grid">
          {[
            { src: "/aqros-assets/images/0lIYsczkL565RKkuliEgly3MKRk.width_1694_height_1490.png", alt: "Monochrome close-up of a black bottle covered in foam", caption: "Black bottle / product study" },
            { src: "/aqros-assets/images/BOHZzqi3UO6xUpG9tgWcqzOfU.width_736_height_977.jpg", alt: "Sculptural four-leaf clover in polished metal on burgundy", caption: "Polished clover / object study" },
            { src: "/aqros-assets/images/hDFmjbmSDQ4iTs6M1y2aLvzO2zY.width_1452_height_1854.webp", alt: "Amber fragrance bottle against a warm backdrop", caption: "Amber bottle / fragrance identity" },
            { src: "/aqros-assets/images/OxHNHx8HXIynYlFKTd7VqBfHxyo.width_6003_height_3169.webp", alt: "Red-lit overhead view of a sports car", caption: "Red light / motion study" },
            { src: "/aqros-assets/images/X4pYm0L72vtwiZQ3F8BIR1sJ9G4.width_1200_height_1551.webp", alt: "Futuristic helmet rendered in black and white", caption: "Future form / concept study" },
            { src: "/aqros-assets/images/xUou32s0MUD9TosECkowqf689s.width_2316_height_1366.webp", alt: "White flowers and citrus slices arranged as a still life", caption: "Citrus and bloom / still life" },
            { src: "/aqros-assets/images/Vs6tLW4jUjWu4DTws7jannb0cyg.width_1200_height_675.webp", alt: "Yellow sports coupe seen from directly above", caption: "Yellow coupe / overhead study" },
            { src: "/aqros-assets/images/8M3jomR34qVpCi2UsoilGsBqpQ.width_1646_height_935.webp", alt: "Sculptural black-and-white object on a dark field", caption: "Dark matter / sculptural study" },
            { src: "/aqros-assets/images/xsVTUUqtRuMNLnql8NGmEJKBOEk.width_1038_height_1536.png", alt: "Reflective silver human bust with a finely ridged surface", caption: "Silver figure / material study" },
          ].map((image) => (
            <figure className="pricing-visual" key={image.src}>
              <div className="pricing-visual-image"><img src={image.src} alt={image.alt} loading="lazy" /><MusicImageButton trackIndex={0} /></div>
              <figcaption>{image.caption}</figcaption>
            </figure>
          ))}
        </div>
      </section>
      <WebsiteFaq />
    </>
  );
}

export function AqrosStudio({
  children,
  editorial,
  projects = [],
  journal = [],
  films = [],
}: {
  children?: React.ReactNode;
  editorial?: React.ReactNode;
  projects?: AqrosProject[];
  journal?: JournalPreview[];
  films?: FilmPreview[];
}) {
  const pathname = usePathname();
  const projectIndex = pathname.startsWith("/work/")
    ? projects.findIndex((project) => `/work/${project.slug}` === pathname)
    : -1;
  const projectPage =
    projectIndex >= 0 ? (
      <AqrosProjectDetail
        project={projects[projectIndex]}
        previous={
          projects[(projectIndex + projects.length - 1) % projects.length]
        }
        next={projects[(projectIndex + 1) % projects.length]}
      />
    ) : null;
  const page =
    projectPage ??
    (pathname === "/work" ? (
      <Work projects={projects} />
    ) : pathname === "/pricing" ? (
      <Pricing />
    ) : (
      <Home
        projects={projects}
        journal={journal}
        films={films}
      />
    ));
  return (
    <MusicAlbumPlayer>
      <div className={`studio-shell ${pathname === "/" ? "home-shell" : ""}`}>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <Header />
      <main id="main-content">
        {children ?? page}
        {editorial}
      </main>
      <Footer />
      </div>
    </MusicAlbumPlayer>
  );
}
