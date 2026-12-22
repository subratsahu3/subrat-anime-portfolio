import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Eye,
  Github,
  Instagram,
  Linkedin,
  Mail,
  Menu,
  X,
} from 'lucide-react';
import {
  PROFILE,
  PROJECTS,
  SERVICES,
  TECHNICAL_SKILLS,
  TECH_STACK,
} from './data/portfolioData';
import Preloader from './components/Preloader';
import ReiatsuCanvas from './components/ReiatsuCanvas';
import ProjectModal from './components/ProjectModal';
import MangekyoSharingan from './components/MangekyoSharingan';
import SusanooShowcase from './components/SusanooShowcase';
import ProfileCard from './components/ProfileCard';
import { Reveal } from './components/Reveal';

const REEL_NAV = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Toolkit', href: '#toolkit' },
  { label: 'Contact', href: '#contact' },
];

// 7 irregular polygonal glass shards that tile seamlessly over the full-bleed hero portrait
const HERO_SHARDS = [
  'polygon(0% 0%, 36% 0%, 28% 42%, 0% 36%)',
  'polygon(36% 0%, 72% 0%, 62% 38%, 28% 42%)',
  'polygon(72% 0%, 100% 0%, 100% 44%, 62% 38%)',
  'polygon(0% 36%, 28% 42%, 34% 76%, 0% 72%)',
  'polygon(28% 42%, 62% 38%, 70% 68%, 34% 76%)',
  'polygon(62% 38%, 100% 44%, 100% 100%, 70% 68%)',
  'polygon(0% 72%, 34% 76%, 70% 68%, 100% 100%, 0% 100%)',
];

function makeShardVectors() {
  return HERO_SHARDS.map((_, idx) => {
    const dirX = idx === 0 || idx === 3 || idx === 6 ? -1 : idx === 2 || idx === 5 ? 1 : Math.random() > 0.5 ? 1 : -1;
    const dirY = idx < 3 ? -1 : idx >= 5 ? 1 : Math.random() > 0.5 ? 1 : -1;
    return {
      tx: dirX * (95 + Math.random() * 140),
      ty: dirY * (65 + Math.random() * 115),
      tz: (Math.random() - 0.3) * 260,
      rx: (Math.random() - 0.5) * 42,
      ry: (Math.random() - 0.5) * 46,
      rz: (Math.random() - 0.5) * 26,
      scale: 0.78 + Math.random() * 0.14,
    };
  });
}

export default function App() {
  const [preloaderDone, setPreloaderDone] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [heroBreak, setHeroBreak] = useState(0);
  const [shardVectors, setShardVectors] = useState(() => makeShardVectors());
  const wasBrokenRef = useRef(false);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const targetParallaxRef = useRef({ x: 0, y: 0 });

  const [activeProjectIndex, setActiveProjectIndex] = useState(null);
  const [sharinganActive, setSharinganActive] = useState(false);
  const [activeEyeType, setActiveEyeType] = useState('mangekyo');
  const [activeTomoeCount, setActiveTomoeCount] = useState(3);
  const [susanooReplayKey, setSusanooReplayKey] = useState(0);

  const handleNavClick = useCallback((e, href) => {
    if (!href?.startsWith('#')) return;
    const id = href.slice(1);
    const el = document.getElementById(id);
    if (!el) return;
    e.preventDefault();
    setMobileMenuOpen(false);
    setActiveSection(id);
    const top = Math.max(0, el.getBoundingClientRect().top + window.scrollY - 68);
    window.scrollTo({ top, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    const ids = ['hero', 'about', 'services', 'skills', 'projects', 'toolkit', 'contact'];
    let raf = null;

    const update = () => {
      const sy = window.scrollY;
      const vh = window.innerHeight || 800;
      const docHeight = document.documentElement.scrollHeight - vh;
      setScrollProgress(docHeight > 0 ? Math.min((sy / docHeight) * 100, 100) : 0);

      // Drive 7-shard reversible 3D break-down & re-arrangement on Hero
      const raw = Math.min(Math.max(sy / (vh * 0.72), 0), 1);
      if (raw > 0.28) {
        wasBrokenRef.current = true;
      } else if (raw < 0.02 && wasBrokenRef.current) {
        wasBrokenRef.current = false;
        setShardVectors(makeShardVectors()); // fresh random cut arrangement each scroll cycle!
      }
      setHeroBreak(raw);

      // Track active nav section
      const probe = sy + 180;
      let current = 'hero';
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= probe) current = id;
      }
      setActiveSection(current);
    };

    const onScroll = () => {
      if (raf) cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    update();
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  // Smooth mouse-driven 3D parallax on desktop only (disabled on touch/Android to eliminate lag)
  useEffect(() => {
    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!canHover) return;

    let raf;
    let cx = 0;
    let cy = 0;

    const onMove = (e) => {
      targetParallaxRef.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      targetParallaxRef.current.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    const onLeave = () => {
      targetParallaxRef.current.x = 0;
      targetParallaxRef.current.y = 0;
    };

    let lastX = 0;
    let lastY = 0;
    const tick = () => {
      cx += (targetParallaxRef.current.x - cx) * 0.08;
      cy += (targetParallaxRef.current.y - cy) * 0.08;
      if (Math.abs(cx - lastX) > 0.0015 || Math.abs(cy - lastY) > 0.0015) {
        lastX = cx;
        lastY = cy;
        setParallax({ x: cx, y: cy });
      }
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    raf = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      cancelAnimationFrame(raf);
    };
  }, []);

  const handleEyeButton = useCallback(() => {
    const pool = ['base', 'mangekyo', 'ems', 'rinne'];
    const chosen = pool[Math.floor(Math.random() * pool.length)];
    const tomoe = chosen === 'base' ? Math.floor(Math.random() * 3) + 1 : 3;
    setActiveEyeType(chosen);
    setActiveTomoeCount(tomoe);
    setSharinganActive(true);
    setSusanooReplayKey((k) => k + 1);
  }, []);

  const closeProject = () => setActiveProjectIndex(null);
  const prevProject = () =>
    setActiveProjectIndex((i) => (i === 0 ? PROJECTS.length - 1 : i - 1));
  const nextProject = () =>
    setActiveProjectIndex((i) => (i === PROJECTS.length - 1 ? 0 : i + 1));

  const ease = heroBreak * heroBreak * (3 - 2 * heroBreak);

  return (
    <div className="relative min-h-screen bg-[#030206] text-white selection:bg-purple-800/45 selection:text-white">
      {/* Top crimson-purple scroll progress bar */}
      <div
        aria-hidden="true"
        className="scroll-progress-bar"
        style={{ width: `${scrollProgress}%` }}
      />

      {!preloaderDone && <Preloader onComplete={() => setPreloaderDone(true)} />}

      {/* Floating crimson & royal-purple ember particles */}
      <ReiatsuCanvas />

      {/* Silent Sharingan overlay (triggered only by eye button) */}
      <MangekyoSharingan
        active={sharinganActive}
        eyeType={activeEyeType}
        tomoeCount={activeTomoeCount}
        onFinish={() => setSharinganActive(false)}
      />

      {/* Slim top navbar matching reel */}
      <header className="fixed top-0 inset-x-0 z-40 reel-nav">
        <nav className="max-w-7xl mx-auto px-5 sm:px-8 h-14 flex items-center justify-between">
          <a
            href="#hero"
            onClick={(e) => handleNavClick(e, '#hero')}
            className="text-base font-black tracking-[0.14em] uppercase text-white"
          >
            SUBRAT<span className="text-mix">.</span>
          </a>

          <div className="hidden md:flex items-center gap-7">
            {REEL_NAV.map((link) => {
              const active = activeSection === link.href.slice(1);
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`text-[11px] font-medium tracking-[0.18em] uppercase transition-colors relative py-1 ${
                    active ? 'text-purple-400' : 'text-white/65 hover:text-white'
                  }`}
                >
                  {link.label}
                  {active && (
                    <span className="absolute bottom-0 inset-x-0 h-[1.5px] bg-mix" />
                  )}
                </a>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label="Toggle menu"
            className="md:hidden p-2 text-white/80 hover:text-white"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </nav>

        {mobileMenuOpen && (
          <div className="md:hidden bg-[#08050d]/96 border-t border-white/10 px-6 py-4 flex flex-col gap-3">
            {REEL_NAV.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="text-sm uppercase tracking-[0.14em] text-white/80 hover:text-purple-400 py-1.5"
              >
                {link.label}
              </a>
            ))}
          </div>
        )}
      </header>

      <main className="relative z-10">
        {/* ==================== 1. HERO (Exact reel X-beam + 7 Random 3D Break-Down Shards) ==================== */}
        <section
          id="hero"
          className="relative min-h-screen w-full flex items-center overflow-hidden bg-[#030206]"
          style={{ perspective: '1400px' }}
        >
          {/* Layer 1: Deep ambient crimson + purple clouds (opposite cursor drift + scroll parallax) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-[-4%] top-1/2 -translate-y-1/2 w-[780px] h-[780px] rounded-full blur-[150px] halo-breathe"
            style={{
              background: 'radial-gradient(circle, #dc2626 0%, #9333ea 44%, #3b0764 68%, transparent 82%)',
              transform: `translate3d(${-parallax.x * 28}px, calc(-50% + ${-parallax.y * 22 + ease * 90}px), 0)`,
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[-10%] bottom-[-10%] w-[460px] h-[460px] rounded-full blur-[140px] opacity-32"
            style={{
              background: 'radial-gradient(circle, #7e22ce 0%, transparent 72%)',
              transform: `translate3d(${parallax.x * 20}px, ${parallax.y * 16 - ease * 60}px, 0)`,
            }}
          />

          {/* Layer 2: Right full-height portrait with parallax + 7 random 3D break-down shards */}
          <div
            className="absolute inset-y-0 right-0 w-full lg:w-[68%]"
            style={{
              perspective: '1300px',
              transformStyle: 'preserve-3d',
              overflow: ease > 0.02 ? 'visible' : 'hidden',
            }}
          >
            {HERO_SHARDS.map((clipPath, idx) => {
              const v = shardVectors[idx];
              const px = parallax.x * (14 + (idx % 3) * 5);
              const py = parallax.y * (10 + (idx % 2) * 5);
              return (
                <div
                  key={idx}
                  aria-hidden="true"
                  className="absolute inset-0 will-change-transform"
                  style={{
                    clipPath,
                    backgroundImage: 'url(/images/hero-portrait.jpg)',
                    backgroundSize: 'cover',
                    backgroundPosition: '70% 22%',
                    transform: `translate3d(${v.tx * ease + px}px, ${v.ty * ease + py + ease * 45}px, ${v.tz * ease}px) rotateX(${v.rx * ease - parallax.y * 3}deg) rotateY(${v.ry * ease + parallax.x * 3.5}deg) rotateZ(${v.rz * ease}deg) scale(${1.04 - (1 - v.scale) * ease})`,
                    opacity: 1 - ease * 0.78,
                    transition: 'transform 55ms linear, opacity 65ms linear',
                  }}
                />
              );
            })}

            {/* Smooth left fade into dark void for crisp hero text */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  'linear-gradient(90deg, #030206 0%, rgba(3,2,6,0.92) 24%, rgba(3,2,6,0.35) 54%, rgba(3,2,6,0.18) 100%)',
                opacity: 1 - ease * 0.4,
              }}
            />
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  'linear-gradient(0deg, #030206 0%, transparent 24%, transparent 82%, rgba(3,2,6,0.65) 100%)',
              }}
            />

            {/* Layer 3: Shimmering obsidian X-beams with stronger foreground 3D parallax */}
            <div
              aria-hidden="true"
              className="hidden sm:block hero-crack-beam w-[135%] h-[10px] left-[-10%] top-[44%]"
              style={{
                transform: `translate3d(${parallax.x * 34 - ease * 90}px, ${parallax.y * 22 - ease * 45}px, 30px) rotate(-26deg)`,
                opacity: Math.max(0, 1 - ease * 0.85),
              }}
            />
            <div
              aria-hidden="true"
              className="hidden sm:block hero-crack-beam w-[130%] h-[9px] left-[2%] top-[52%]"
              style={{
                transform: `translate3d(${parallax.x * 38 + ease * 100}px, ${parallax.y * 26 + ease * 55}px, 40px) rotate(38deg)`,
                opacity: Math.max(0, 1 - ease * 0.85),
              }}
            />
            <div
              aria-hidden="true"
              className="hidden md:block hero-crack-beam w-[11px] h-[110%] left-[44%] top-[-8%]"
              style={{
                transform: `translate3d(${parallax.x * 26}px, ${parallax.y * 16 - ease * 90}px, 24px) rotate(8deg)`,
                opacity: Math.max(0, 1 - ease * 0.9),
              }}
            />
          </div>

          {/* Layer 4: Foreground Hero Typography (crisp subtle parallax + scroll scatter) */}
          <div className="relative z-10 max-w-7xl mx-auto w-full px-6 sm:px-10 lg:px-14 pt-16">
            <div className="max-w-xl">
              <p
                className={`font-mono text-[11px] tracking-[0.32em] uppercase text-mix font-semibold mb-4 ${preloaderDone ? 'hero-enter-1' : 'opacity-0'}`}
                style={{
                  transform: `translate3d(${parallax.x * 10 - ease * 45}px, ${parallax.y * 6 - ease * 18}px, 0)`,
                  opacity: preloaderDone ? 1 - ease * 0.9 : 0,
                }}
              >
                {PROFILE.handle} · AI Systems Architect
              </p>

              <h1
                className={`text-5xl sm:text-7xl xl:text-[5.25rem] font-black tracking-[-0.03em] leading-[0.95] uppercase text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.85)] ${preloaderDone ? 'hero-enter-2' : 'opacity-0'}`}
                style={{
                  transform: `translate3d(${parallax.x * 16 - ease * 75}px, ${parallax.y * 10 - ease * 10}px, 0)`,
                  opacity: preloaderDone ? 1 - ease * 0.88 : 0,
                }}
              >
                SUBRAT SAHU<span className="text-mix">.</span>
              </h1>

              <p
                className={`mt-4 text-xs sm:text-sm font-mono uppercase tracking-[0.22em] text-white/70 ${preloaderDone ? 'hero-enter-3' : 'opacity-0'}`}
                style={{
                  transform: `translate3d(${parallax.x * 9 - ease * 35}px, ${parallax.y * 6 + ease * 14}px, 0)`,
                  opacity: preloaderDone ? 1 - ease * 0.9 : 0,
                }}
              >
                PyPI Maintainer · Full-Stack &amp; AI Builder
              </p>

              <p
                className={`mt-4 text-sm sm:text-base text-white/65 max-w-md leading-relaxed ${preloaderDone ? 'hero-enter-3' : 'opacity-0'}`}
                style={{
                  transform: `translate3d(${parallax.x * 6 - ease * 22}px, ${parallax.y * 4 + ease * 24}px, 0)`,
                  opacity: preloaderDone ? 1 - ease * 0.92 : 0,
                }}
              >
                {PROFILE.tagline}
              </p>

              <div
                className={`mt-8 flex flex-wrap items-center gap-3.5 ${preloaderDone ? 'hero-enter-4' : 'opacity-0'}`}
                style={{
                  transform: `translate3d(${parallax.x * 14}px, ${parallax.y * 10 + ease * 34}px, 0)`,
                  opacity: preloaderDone ? 1 - ease * 0.95 : 0,
                }}
              >
                <a
                  href="#projects"
                  onClick={(e) => handleNavClick(e, '#projects')}
                  className="btn-crimson inline-flex items-center gap-2 px-7 py-3 rounded-full text-xs font-semibold uppercase tracking-[0.14em] text-white"
                >
                  View Work
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <a
                  href="#contact"
                  onClick={(e) => handleNavClick(e, '#contact')}
                  className="btn-outline inline-flex items-center gap-2 px-7 py-3 rounded-full text-xs font-semibold uppercase tracking-[0.14em] text-white"
                >
                  Get In Touch
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ==================== 2. ABOUT SUBRAT. (Floating 3D neon card) ==================== */}
        <section id="about" className="scroll-mt-16 border-t border-white/5 py-24 sm:py-32 px-6 sm:px-10 relative overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-[-6%] top-1/2 -translate-y-1/2 w-[560px] h-[560px] rounded-full blur-[150px] halo-breathe"
            style={{ background: 'radial-gradient(circle, #dc2626 0%, #9333ea 52%, transparent 76%)' }}
          />
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center relative z-10">
            <Reveal className="lg:col-span-6">
              <h2 className="text-4xl sm:text-6xl font-black uppercase tracking-[-0.02em] leading-[0.96] text-white">
                ABOUT
                <br />
                SUBRAT<span className="text-mix">.</span>
              </h2>
              <div className="w-16 h-[3px] bg-mix mt-5 mb-7" />

              <div className="space-y-4 text-sm sm:text-base text-white/70 leading-relaxed max-w-lg">
                <p>
                  I&apos;m <span className="text-white font-semibold">Subrat Sahu</span> ({PROFILE.handle}), an AI Systems Architect, PyPI maintainer, and open-source developer based in {PROFILE.location} studying at {PROFILE.education}.
                </p>
                <p>
                  I build scientific software (<span className="text-white">SpecLab</span> on PyPI), multi-agent runtimes (<span className="text-white">AgentOps</span>), causal hypergraphs (<span className="text-white">ISOMORPH</span>), and clean, high-impact web experiences archived with Zenodo DOIs.
                </p>
              </div>

              <div className="mt-8 flex flex-wrap gap-2.5">
                <a href={PROFILE.github} target="_blank" rel="noreferrer" className="btn-outline px-4 py-2 rounded-full font-mono text-[11px] text-white/85">
                  GitHub ↗
                </a>
                <a href={PROFILE.pypi} target="_blank" rel="noreferrer" className="btn-outline px-4 py-2 rounded-full font-mono text-[11px] text-white/85">
                  PyPI: SpecLab ↗
                </a>
                <a href={PROFILE.zenodo} target="_blank" rel="noreferrer" className="btn-outline px-4 py-2 rounded-full font-mono text-[11px] text-white/85">
                  Zenodo DOI ↗
                </a>
                <a href={PROFILE.resumeUrl} target="_blank" rel="noreferrer" className="btn-outline px-4 py-2 rounded-full font-mono text-[11px] text-white/85">
                  Resume PDF ↗
                </a>
              </div>
            </Reveal>

            <Reveal delay={100} className="lg:col-span-6 flex justify-center">
              <ProfileCard />
            </Reveal>
          </div>
        </section>

        {/* ==================== 3. SERVICES (Centered narrow stack with slash sweep) ==================== */}
        <section id="services" className="scroll-mt-16 border-t border-white/5 py-24 sm:py-28 px-6 sm:px-10 relative overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 w-[620px] h-[460px] rounded-full blur-[150px] opacity-38"
            style={{ background: 'radial-gradient(circle, #dc2626 0%, #9333ea 52%, transparent 78%)' }}
          />
          <div className="max-w-2xl mx-auto relative z-10">
            <Reveal>
              <h2 className="text-center text-3xl sm:text-5xl font-black uppercase tracking-[0.04em] text-white mb-12">
                SERVICES<span className="text-mix">.</span>
              </h2>
            </Reveal>

            <div className="flex flex-col gap-3">
              {SERVICES.map((service, idx) => (
                <Reveal
                  key={service.id}
                  delay={idx * 55}
                  variant={idx % 2 === 0 ? 'left' : 'right'}
                >
                  <a
                    href="#contact"
                    onClick={(e) => handleNavClick(e, '#contact')}
                    className="reel-row rounded-lg px-6 py-4 flex items-center justify-between gap-4 group"
                  >
                    <div className="flex items-center gap-4 min-w-0 relative z-10">
                      <span className="font-mono text-xs font-semibold text-red-400 shrink-0">
                        {service.id}
                      </span>
                      <div className="min-w-0">
                        <h3 className="text-sm sm:text-base font-bold text-white truncate">
                          {service.title}
                        </h3>
                        <p className="text-[11px] font-mono text-white/55 mt-0.5 truncate">
                          {service.summary}
                        </p>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-white/40 group-hover:text-red-400 group-hover:translate-x-1 transition-all shrink-0 relative z-10" />
                  </a>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ==================== 4. TECHNICAL SKILLS ==================== */}
        <section id="skills" className="scroll-mt-16 border-t border-white/5 py-24 sm:py-28 px-6 sm:px-10 relative overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[-8%] top-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full blur-[150px] opacity-38"
            style={{ background: 'radial-gradient(circle, #dc2626 0%, #6b21a8 54%, transparent 78%)' }}
          />
          <div className="max-w-2xl mx-auto relative z-10">
            <div className="flex flex-col gap-3 mb-10">
              {TECHNICAL_SKILLS.map((skill, idx) => (
                <Reveal
                  key={skill.title}
                  delay={idx * 50}
                  variant={idx % 2 === 0 ? 'right' : 'left'}
                >
                  <div className="reel-row rounded-lg px-6 py-4 flex items-center justify-between gap-4">
                    <div className="relative z-10">
                      <h3 className="text-sm sm:text-base font-bold text-white">
                        {skill.title}
                      </h3>
                      <p className="text-[11px] font-mono text-white/50 mt-0.5">
                        {skill.stack}
                      </p>
                    </div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-purple-300 shrink-0 relative z-10">
                      {skill.level}
                    </span>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal>
              <h2 className="text-center text-3xl sm:text-5xl font-black uppercase tracking-[0.04em] text-white">
                TECHNICAL SKILLS<span className="text-mix">.</span>
              </h2>
            </Reveal>
          </div>
        </section>

        {/* ==================== 5. PROJECTS (Susanoo Legs->Head + 1-by-1 Reveal) ==================== */}
        <section id="projects" className="scroll-mt-16 border-t border-white/5 py-24 sm:py-28 px-6 sm:px-10">
          <div className="max-w-6xl mx-auto">
            <Reveal>
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
                <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-[0.02em] text-white">
                  PROJECTS<span className="text-mix">.</span>
                </h2>
                <a
                  href={`${PROFILE.github}?tab=repositories`}
                  target="_blank"
                  rel="noreferrer"
                  className="font-mono text-xs uppercase tracking-[0.18em] text-white/60 hover:text-red-400 inline-flex items-center gap-1.5 transition"
                >
                  All GitHub Repos <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </Reveal>

            <SusanooShowcase
              projects={PROJECTS}
              onOpenProject={(idx) => setActiveProjectIndex(idx)}
              replayKey={susanooReplayKey}
            />
          </div>
        </section>

        {/* ==================== 6. MY TOOLKIT. ==================== */}
        <section id="toolkit" className="scroll-mt-16 border-t border-white/5 py-24 sm:py-28 px-6 sm:px-10 relative overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 w-[680px] h-[280px] rounded-full blur-[130px] opacity-40"
            style={{ background: 'radial-gradient(circle, #dc2626 0%, #9333ea 52%, transparent 78%)' }}
          />
          <div className="max-w-4xl mx-auto text-center relative z-10">
            <Reveal>
              <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-[0.04em] text-white mb-10">
                MY TOOLKIT<span className="text-mix">.</span>
              </h2>
            </Reveal>

            <div className="flex flex-wrap justify-center gap-3">
              {TECH_STACK.map((tool, idx) => (
                <Reveal key={tool.name} delay={idx * 38} variant="flip">
                  <div className="toolkit-pill rounded-lg px-4 py-2.5 inline-flex items-center gap-2.5">
                    <span
                      className="w-6 h-6 rounded flex items-center justify-center font-mono font-bold text-[10px]"
                      style={{
                        backgroundColor: `${tool.color}26`,
                        color: tool.color,
                        border: `1px solid ${tool.color}66`,
                      }}
                    >
                      {tool.short}
                    </span>
                    <span className="text-xs font-medium text-white/90">
                      {tool.name}
                    </span>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ==================== 7. CONTACT. (NO phone number) ==================== */}
        <section id="contact" className="scroll-mt-16 border-t border-white/5 py-24 sm:py-32 px-6 sm:px-10 relative overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 -translate-x-1/2 bottom-0 w-[680px] h-[440px] rounded-full blur-[145px] opacity-48"
            style={{ background: 'radial-gradient(circle, #dc2626 0%, #9333ea 48%, transparent 78%)' }}
          />
          <div className="max-w-3xl mx-auto text-center relative z-10">
            <Reveal>
              <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-[0.04em] text-white">
                CONTACT<span className="text-mix">.</span>
              </h2>
              <p className="mt-4 text-sm text-white/60">
                Available for freelance AI, Python, and full-stack projects. No phone number listed—reach out directly below.
              </p>
            </Reveal>

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-left">
              <Reveal delay={40}>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="reel-row rounded-lg p-5 flex items-center justify-between group"
                >
                  <div className="flex items-center gap-4 min-w-0 relative z-10">
                    <Mail className="w-5 h-5 text-red-400 shrink-0" />
                    <div className="min-w-0">
                      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/45">Gmail</p>
                      <p className="text-sm font-semibold text-white truncate">{PROFILE.email}</p>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-white/40 group-hover:text-red-400 shrink-0 relative z-10" />
                </a>
              </Reveal>

              <Reveal delay={90}>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  className="reel-row rounded-lg p-5 flex items-center justify-between group"
                >
                  <div className="flex items-center gap-4 relative z-10">
                    <Github className="w-5 h-5 text-purple-400 shrink-0" />
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/45">GitHub</p>
                      <p className="text-sm font-semibold text-white">{PROFILE.handle}</p>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-white/40 group-hover:text-purple-400 shrink-0 relative z-10" />
                </a>
              </Reveal>

              <Reveal delay={140}>
                <a
                  href={PROFILE.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="reel-row rounded-lg p-5 flex items-center justify-between group"
                >
                  <div className="flex items-center gap-4 relative z-10">
                    <Instagram className="w-5 h-5 text-red-400 shrink-0" />
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/45">Instagram</p>
                      <p className="text-sm font-semibold text-white">{PROFILE.instagramHandle}</p>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-white/40 group-hover:text-red-400 shrink-0 relative z-10" />
                </a>
              </Reveal>

              <Reveal delay={190}>
                <a
                  href={`mailto:${PROFILE.email}?subject=Freelance%20Project%20Inquiry`}
                  className="reel-row rounded-lg p-5 flex items-center justify-between group"
                >
                  <div className="flex items-center gap-4 relative z-10">
                    <Briefcase className="w-5 h-5 text-purple-400 shrink-0" />
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/45">Freelance</p>
                      <p className="text-sm font-semibold text-white">{PROFILE.freelanceLabel}</p>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-white/40 group-hover:text-purple-400 shrink-0 relative z-10" />
                </a>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      {/* Minimal footer */}
      <footer className="relative z-10 border-t border-white/10 py-8 px-6 sm:px-10 bg-[#030206]">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-mono text-xs text-white/50">
            © {new Date().getFullYear()} Subrat Sahu ({PROFILE.handle})
          </p>
          <div className="flex items-center gap-5 text-xs text-white/60">
            <a href={PROFILE.github} target="_blank" rel="noreferrer" className="hover:text-purple-400 transition inline-flex items-center gap-1">
              <Github className="w-3.5 h-3.5" /> GitHub
            </a>
            <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="hover:text-red-400 transition inline-flex items-center gap-1">
              <Linkedin className="w-3.5 h-3.5" /> LinkedIn
            </a>
            <a href={`mailto:${PROFILE.email}`} className="hover:text-purple-400 transition inline-flex items-center gap-1">
              <Mail className="w-3.5 h-3.5" /> Gmail
            </a>
          </div>
        </div>
      </footer>

      {/* Project Detail Modal */}
      <ProjectModal
        project={activeProjectIndex !== null ? PROJECTS[activeProjectIndex] : null}
        onClose={closeProject}
        onPrev={prevProject}
        onNext={nextProject}
      />

      {/* Silent Sharingan Eye Button */}
      <button
        type="button"
        onClick={handleEyeButton}
        title="Awaken Sharingan & Susanoo"
        aria-label="Awaken Sharingan and Susanoo animation"
        className="fixed bottom-5 right-5 z-40 w-11 h-11 rounded-full bg-[#090410]/95 border border-purple-600/65 shadow-[0_0_26px_rgba(220,38,38,0.65),0_0_24px_rgba(147,51,234,0.68)] flex items-center justify-center text-red-400 hover:scale-105 hover:text-white hover:border-red-500 transition cursor-pointer"
      >
        <Eye className="w-5 h-5" />
      </button>
    </div>
  );
}
