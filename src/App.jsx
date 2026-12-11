import { useEffect, useRef, useState } from 'react';

import PillNav from './components/reactbits/PillNav';
import Crosshair from './components/reactbits/Crosshair';
import LaserFlow from './components/reactbits/LaserFlow';
import ParticleText from './components/reactbits/ParticleText';
import StarBorder from './components/reactbits/StarBorder';
import ScrollExpand from './components/reactbits/ScrollExpand';
import ScrollStack, { ScrollStackItem } from './components/reactbits/ScrollStack';
import ChromaGrid from './components/reactbits/ChromaGrid';
import CircularCarousel from './components/reactbits/CircularCarousel';
import InfiniteMenu from './components/reactbits/InfiniteMenu';
import BorderGlow from './components/reactbits/BorderGlow';
import Lanyard from './components/reactbits/Lanyard';

import {
  ARCHIVE_ITEMS,
  BADGE_BACK_SVG,
  BADGE_FRONT_SVG,
  CAPABILITIES,
  CHROMA_STUDIES,
  NAV_ITEMS,
  PROJECTS
} from './data/portfolioData';

const LogoMark = () => (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="M4 19V5l8 8 8-8v14"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default function App() {
  const heroCardRef = useRef(null);
  const [activeHref, setActiveHref] = useState('#home');
  const [showCrosshair, setShowCrosshair] = useState(true);
  const [carouselPreset, setCarouselPreset] = useState('cylinder');
  const [badgeFinish, setBadgeFinish] = useState('holographic');
  const [copied, setCopied] = useState(false);
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const ids = ['home', 'work', 'archive', 'about', 'contact'];
    const sections = ids.map(id => document.getElementById(id)).filter(Boolean);
    const observer = new IntersectionObserver(
      entries => {
        const visible = entries.find(entry => entry.isIntersecting);
        if (visible) setActiveHref(`#${visible.target.id}`);
      },
      { rootMargin: '-40% 0px -50% 0px' }
    );
    sections.forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('mayank@example.com');
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = e => {
    e.preventDefault();
    if (!formState.name.trim() || !formState.email.trim() || !formState.message.trim()) return;
    setSent(true);
    setFormState({ name: '', email: '', message: '' });
    setTimeout(() => setSent(false), 3500);
  };

  return (
    <>
      {showCrosshair && (
        <Crosshair
          color="#ffffff"
          thickness={1}
          opacity={0.45}
          smoothing={0.32}
          targetEffect="lock"
          showCoordinates={false}
        />
      )}

      <div className="nav-shell">
        <PillNav
          logo={<LogoMark />}
          logoAlt="Mayank"
          logoHref="#home"
          items={NAV_ITEMS}
          activeHref={activeHref}
          onItemClick={item => item.href && setActiveHref(item.href)}
          theme="dark"
          layout="split"
          surface="glass"
          itemStyle="pill"
          hoverEffect="glide"
          indicator="dot"
        />
      </div>

      {/* Hero */}
      <section id="home" className="hero">
        <div className="hero-bg">
          <LaserFlow
            surfaceRef={heroCardRef}
            beamPosition={0.5}
            color="#3847ff"
            intensity={1.6}
            flare={1.4}
            spread={1.5}
            spill={1}
            fog={0.18}
            dust={1.4}
            theme="dark"
          />
        </div>

        <div className="hero-title-wrap">
          <ParticleText
            text="MAYANK"
            particleSize={2}
            density={4}
            color="#f4f4f5"
            highlightColor="#3847ff"
            highlightMode="motion"
            shape="circle"
            intro="gather"
            clickBurst
            pointerRepel={42}
            repelRadius={120}
            fontSize="clamp(3.5rem, 11vw, 7.5rem)"
            fontWeight={800}
            glow
          />
        </div>

        <div ref={heroCardRef} className="hero-card">
          <p className="hero-copy">
            Developer and UI engineer building interactive web apps, 3D scenes, and custom motion components.
          </p>
          <div className="hero-actions">
            <StarBorder as="a" href="#work" color="#ffffff" trailColor="#3847ff" radius={999} hover="lap" clickPulse>
              View Work
            </StarBorder>
            <StarBorder
              as="a"
              href="#contact"
              color="#a1a1aa"
              trailColor="#ffffff"
              radius={999}
              hover="brighten"
              clickPulse
            >
              Get in Touch
            </StarBorder>
          </div>
        </div>
      </section>

      {/* Scroll Expand Transition */}
      <ScrollExpand
        src="https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1800&q=85&auto=format&fit=crop"
        alt="Night mountain landscape"
        title="Selected Work"
        scrollHint="Scroll"
        startWidth={46}
        startHeight={60}
        startRadius={24}
        mediaZoom={1.3}
        useWindowScroll
      >
        <h2 style={{ margin: '0 0 10px', fontSize: 'clamp(1.8rem, 3.5vw, 3rem)' }}>
          Interfaces that respond to touch and motion
        </h2>
        <p style={{ margin: 0, maxWidth: '48ch', color: 'rgba(255,255,255,0.8)', lineHeight: 1.6 }}>
          A mix of full-stack products, 3D storefronts, and visual experiments.
        </p>
      </ScrollExpand>

      {/* Work Stack */}
      <section id="work" className="section">
        <div className="section-header">
          <div>
            <span className="section-kicker">Projects</span>
            <h2 className="section-title">Featured Work</h2>
          </div>
          <p className="section-sub">Scroll through recent builds across web apps, 3D UI, and AI tools.</p>
        </div>

        <ScrollStack
          useWindowScroll
          itemDistance={96}
          itemStackDistance={22}
          stackPosition="14%"
          itemScale={0.04}
          baseScale={0.84}
          dimAmount={0.22}
          holdDistance={140}
        >
          {PROJECTS.map(project => (
            <ScrollStackItem key={project.title} itemClassName="work-stack-card">
              <div>
                <div className="work-card-meta">{project.year}</div>
                <h3 className="work-card-title">{project.title}</h3>
                <p className="work-card-desc">{project.description}</p>
                <div className="tag-row">
                  {project.tags.map(tag => (
                    <span key={tag} className="tag">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <div className="work-card-thumb">
                <img src={project.image} alt={project.title} loading="lazy" />
              </div>
            </ScrollStackItem>
          ))}
        </ScrollStack>
      </section>

      {/* ChromaGrid Visual Studies */}
      <section className="section">
        <div className="section-header">
          <div>
            <span className="section-kicker">Visual Studies</span>
            <h2 className="section-title">Light &amp; Color</h2>
          </div>
          <p className="section-sub">Move your cursor across the cards to reveal color and edge glow.</p>
        </div>

        <ChromaGrid items={CHROMA_STUDIES} columns={3} radius={260} cardRadius={22} damping={0.5} frame theme="dark" />
      </section>

      {/* 3D Archive */}
      <section id="archive" className="section">
        <div className="section-header">
          <div>
            <span className="section-kicker">Archive</span>
            <h2 className="section-title">3D Exhibition</h2>
          </div>
          <div className="tab-group" role="tablist" aria-label="Carousel layout">
            {['cylinder', 'orbit', 'wheel', 'panorama'].map(mode => (
              <button
                key={mode}
                type="button"
                className="tab-btn"
                data-active={carouselPreset === mode}
                onClick={() => setCarouselPreset(mode)}
              >
                {mode.charAt(0).toUpperCase() + mode.slice(1)}
              </button>
            ))}
          </div>
        </div>

        <div style={{ width: '100%', height: 540, position: 'relative', marginBottom: 88 }}>
          <CircularCarousel
            items={ARCHIVE_ITEMS}
            preset={carouselPreset}
            intro="rise"
            cardWidth={220}
            aspectRatio={1}
            speed={12}
            fadeColor="#09090b"
            captions
          />
        </div>

        <div className="section-header">
          <div>
            <span className="section-kicker">Explorer</span>
            <h2 className="section-title">Interactive Sphere</h2>
          </div>
          <p className="section-sub">Drag to spin or click any tile to bring it forward.</p>
        </div>

        <div
          style={{
            height: 580,
            position: 'relative',
            borderRadius: 24,
            overflow: 'hidden',
            border: '1px solid var(--border)'
          }}
        >
          <InfiniteMenu
            items={ARCHIVE_ITEMS}
            count={140}
            tileSize={0.62}
            roundness={0.2}
            zoom={1.65}
            autoplay={4}
            grayscale
            dim={0.5}
            theme="dark"
            accentColor="#ffffff"
            backgroundColor="#09090b"
          />
        </div>
      </section>

      {/* About + Lanyard */}
      <section id="about" className="section">
        <div className="about-grid">
          <div>
            <span className="section-kicker">About</span>
            <h2 className="section-title" style={{ marginBottom: 18 }}>
              Hey, I’m Mayank.
            </h2>
            <p className="section-sub" style={{ maxWidth: '58ch' }}>
              I build web applications with Python, React, and Three.js. Most of my work sits between full-stack AI tools
              and interactive frontend design—focusing on fast load times, clear layouts, and motion that feels natural.
            </p>

            <div className="cap-grid">
              {CAPABILITIES.map(item => (
                <BorderGlow
                  key={item.title}
                  backgroundColor="#111115"
                  borderRadius={20}
                  glowRadius={32}
                  glowIntensity={0.85}
                  colors={['#3847ff', '#a855f7', '#38bdf8']}
                >
                  <div className="cap-card-body">
                    <h3>{item.title}</h3>
                    <p>{item.body}</p>
                  </div>
                </BorderGlow>
              ))}
            </div>
          </div>

          <div className="lanyard-stage">
            <Lanyard
              frontImage={BADGE_FRONT_SVG}
              backImage={BADGE_BACK_SVG}
              finish={badgeFinish}
              cardColor="#111116"
              strapColor="#16161b"
              metal="graphite"
              orientation="portrait"
              cornerRadius={0.26}
              size={0.64}
              breeze={0.4}
            />
            <div className="lanyard-controls">
              <div className="tab-group">
                {['holographic', 'glossy', 'metallic'].map(f => (
                  <button
                    key={f}
                    type="button"
                    className="tab-btn"
                    data-active={badgeFinish === f}
                    onClick={() => setBadgeFinish(f)}
                  >
                    {f.charAt(0).toUpperCase() + f.slice(1)}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="section">
        <BorderGlow
          backgroundColor="#111115"
          borderRadius={28}
          glowRadius={40}
          glowIntensity={0.9}
          colors={['#3847ff', '#c084fc', '#38bdf8']}
        >
          <div className="contact-inner">
            <div>
              <span className="section-kicker">Contact</span>
              <h2 className="section-title" style={{ marginBottom: 14 }}>
                Let’s work together.
              </h2>
              <p className="section-sub">
                Have a project in mind or just want to say hi? Drop a message or reach out directly.
              </p>

              <div className="contact-links">
                <button type="button" className="contact-link-btn" onClick={handleCopyEmail}>
                  <span>mayank@example.com</span>
                  <span style={{ color: 'var(--muted)', fontSize: 12 }}>{copied ? 'Copied' : 'Copy'}</span>
                </button>
                <a className="contact-link-btn" href="https://github.com" target="_blank" rel="noreferrer">
                  <span>GitHub</span>
                  <span style={{ color: 'var(--muted)', fontSize: 12 }}>↗</span>
                </a>
                <a className="contact-link-btn" href="https://linkedin.com" target="_blank" rel="noreferrer">
                  <span>LinkedIn</span>
                  <span style={{ color: 'var(--muted)', fontSize: 12 }}>↗</span>
                </a>
              </div>
            </div>

            <form className="contact-form" onSubmit={handleSubmit}>
              <input
                className="field"
                type="text"
                placeholder="Your name"
                value={formState.name}
                onChange={e => setFormState(s => ({ ...s, name: e.target.value }))}
                required
              />
              <input
                className="field"
                type="email"
                placeholder="Your email"
                value={formState.email}
                onChange={e => setFormState(s => ({ ...s, email: e.target.value }))}
                required
              />
              <textarea
                className="field"
                rows={4}
                placeholder="Tell me about your project..."
                value={formState.message}
                onChange={e => setFormState(s => ({ ...s, message: e.target.value }))}
                required
              />
              <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginTop: 4 }}>
                <StarBorder type="submit" color="#ffffff" trailColor="#3847ff" radius={999} hover="lap" clickPulse>
                  Send Message
                </StarBorder>
                {sent && <span style={{ fontSize: 13, color: 'var(--muted)' }}>Message sent.</span>}
              </div>
            </form>
          </div>
        </BorderGlow>
      </section>

      <footer className="footer">
        <span>© {new Date().getFullYear()} Mayank</span>
        <span>Built with React &amp; Three.js</span>
      </footer>

      <button type="button" className="cursor-toggle" onClick={() => setShowCrosshair(v => !v)}>
        {showCrosshair ? 'Hide Crosshair' : 'Show Crosshair'}
      </button>
    </>
  );
}
