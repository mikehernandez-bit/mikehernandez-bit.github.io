import { useEffect, useMemo, useRef, useState } from 'react';
import { profile, getContent } from './data';
import { getCopy } from './copy';
import { Icon, Modal, Reveal, SectionHeading, Tags, assetUrl } from './components';
import ImageGallery from './ImageGallery';
import ProjectVisual from './ProjectVisual';
import { usePreference, useReadingProgress, useReducedMotion, useVisibility } from './hooks';
import '../css/styles.css';

const sectionIds = ['about', 'experience', 'projects', 'skills', 'engineering', 'certs', 'contact'];
const mainNav = ['about', 'experience', 'projects', 'certs', 'contact'];
const number = (value) => String(value).padStart(2, '0');
const ExternalLink = ({ href, children, className = '' }) => <a className={className} href={href} target="_blank" rel="noopener noreferrer">{children}<Icon name="external" /></a>;

function Header({ t, lang, setLang, theme, setTheme, motion, motionPreference, setMotionPreference, reduced, active, onCommands }) {
  const [open, setOpen] = useState(false);
  const root = useRef(null);
  const toggle = useRef(null);
  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 721px)');
    const closeOnDesktop = () => { if (desktop.matches) setOpen(false); };
    desktop.addEventListener('change', closeOnDesktop);
    return () => desktop.removeEventListener('change', closeOnDesktop);
  }, []);
  useEffect(() => {
    if (!open) return;
    const outside = (e) => { if (!root.current?.contains(e.target)) setOpen(false); };
    const escape = (e) => { if (e.key === 'Escape') { setOpen(false); toggle.current?.focus(); } };
    document.addEventListener('pointerdown', outside);
    document.addEventListener('keydown', escape);
    return () => { document.removeEventListener('pointerdown', outside); document.removeEventListener('keydown', escape); };
  }, [open]);
  return <header className="site-header" ref={root}>
    <div className="container header-inner">
      <a className="brand" href="#top" aria-label={t.home}><span className="brand-mark">jh<span>.</span></span><span className="brand-caption">JHOAN HERNANDEZ<span>SOFTWARE DEVELOPER</span></span></a>
      <nav className="desktop-nav" aria-label={t.navLabel}>{mainNav.map((id) => <a key={id} href={`#${id}`} aria-current={active === id ? 'location' : undefined}>{t.nav[id]}</a>)}</nav>
      <div className="header-tools">
        <button className="icon-button command-trigger" onClick={onCommands} aria-label={t.commands} title={t.commands}><Icon name="search" /></button>
        <button className="icon-button" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} aria-label={t.theme} title={t.theme}><Icon name={theme === 'dark' ? 'sun' : 'moon'} /></button>
        <button className="icon-button motion-trigger" disabled={reduced} aria-label={reduced ? t.systemMotion : motion ? t.motionOff : t.motionOn} title={reduced ? t.systemMotion : motion ? t.motionOff : t.motionOn} onClick={() => setMotionPreference(motionPreference === 'on' ? 'off' : 'on')}><Icon name={motion ? 'pause' : 'play'} /></button>
        <button className="language-button" lang={lang === 'es' ? 'en' : 'es'} onClick={() => setLang(lang === 'es' ? 'en' : 'es')} aria-label={t.language}>{lang === 'es' ? 'EN' : 'ES'}</button>
        <button ref={toggle} className="icon-button menu-trigger" aria-label={open ? t.close : t.menu} aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)}><Icon name={open ? 'close' : 'menu'} /></button>
      </div>
    </div>
    <nav id="mobile-menu" className="mobile-nav" hidden={!open} aria-label={t.navLabel}>{sectionIds.map((id, i) => <a key={id} href={`#${id}`} aria-current={active === id ? 'location' : undefined} onClick={() => setOpen(false)}><span>{number(i + 1)}</span>{t.nav[id]}<Icon /></a>)}</nav>
  </header>;
}

function Hero({ t, cv }) {
  const { ref: portraitVisibility, isVisible } = useVisibility();
  return <section className="hero" aria-labelledby="hero-title">
    <div className="container hero-grid">
      <div className="hero-copy">
        <p className="availability"><span aria-hidden="true" />{t.available}</p>
        <p className="eyebrow hero-role">{t.badge}</p>
        <h1 id="hero-title">{t.hello}<br /><span>Jhoan<span className="hero-dot">.</span></span></h1>
        <p className="hero-lead">{t.heroLead}</p>
        <div className="hero-actions"><a className="button button-primary" href="#projects">{t.viewProjects}<Icon name="down" /></a><a className="button button-secondary" href={assetUrl(cv)} target="_blank" rel="noopener noreferrer">{t.cv}<Icon name="file" /></a></div>
        <div className="hero-links"><ExternalLink href={profile.github}>GitHub</ExternalLink><ExternalLink href={profile.linkedin}>LinkedIn</ExternalLink><span>{t.cvLanguage}</span></div>
      </div>
      <div className="portrait-stage" ref={portraitVisibility} data-running={isVisible}>
        <div className="portrait-orbit orbit-one" aria-hidden="true" /><div className="portrait-orbit orbit-two" aria-hidden="true" />
        <span className="portrait-coordinate mono" aria-hidden="true">01 / JH</span>
        <figure className="portrait"><div className="portrait-frame"><img src={assetUrl('/img/avatar.jpg')} alt={t.portrait} width="540" height="792" fetchPriority="high" /></div><figcaption><span>Mike Jhoan Hernandez Chala</span><span className="mono">{t.location} · UNS</span></figcaption></figure>
        <div className="portrait-note"><Icon name="code" /><div><span className="mono">{t.focus}</span><strong>{t.role}</strong></div></div>
        <span className="portrait-axis mono" aria-hidden="true">BUILD WITH PURPOSE / 2026</span>
      </div>
    </div>
    <div className="container hero-bottom"><span>{t.heroFoot}</span><a href="#about">{t.scroll}<Icon name="down" /></a><span className="mono">PYTHON · JAVA · SQL</span></div>
  </section>;
}

function ProjectCard({ project, index, t, onImage, featured }) {
  const portfolioVisual = <div className="portfolio-project-visual" aria-label={t.portfolioPreview}>
    <div className="portfolio-preview-top"><span className="brand-mark">jh<span>.</span></span><span className="mono">PORTAFOLIO / 2026</span><span className="portfolio-preview-menu" aria-hidden="true">⌘</span></div>
    <div className="portfolio-preview-body"><span className="availability"><span aria-hidden="true" />{t.available}</span><p className="mono">{t.badge}</p><strong>{t.hello}<em> Jhoan.</em></strong><span className="portfolio-preview-line" /><small>{t.portfolioPreviewNote}</small></div>
  </div>;
  return <article className={`project-card ${featured ? 'project-featured' : ''}`}>
    <div className="project-visual">
      <div className="project-window">
      <div className="window-bar" aria-hidden="true"><span className="window-dots"><i /><i /><i /></span><span>{project.name}</span><span>{number(index + 1)}</span></div>
      {project.image ? <button className="project-image-button" aria-label={`${t.zoom}: ${project.name}`} onClick={() => onImage(project.id)}>
        <img src={assetUrl(project.image)} alt={project.imageAlt} loading="lazy" decoding="async" width="1440" height="900" />
        <span className="image-expand"><Icon name="expand" /><span>{t.zoom}</span></span>
      </button> : project.visualType === 'portfolio' ? portfolioVisual : <ProjectVisual type={project.visualType} t={t} />}
      </div>
    </div>
    <div className="project-body">
      <div className="project-meta"><span className="mono">{t.case} / {number(index + 1)}</span><span className="category-label">{project.label}</span></div>
      <h3>{project.name}<span className="accent">.</span></h3><p className="project-subtitle">{project.subtitle}</p>
      <p className="project-description">{project.description}</p>
      <div className="project-impact"><span className="mono">{t.solves}</span><p>{project.impact}</p></div>
      <Tags items={project.tags} />
      <details className="project-details"><summary>{t.detail}<span aria-hidden="true">+</span></summary><ul>{project.highlights.map((item) => <li key={item}>{item}</li>)}</ul></details>
      {project.codeUrl && <ExternalLink className="project-code" href={project.codeUrl}>{project.codeLabel}</ExternalLink>}
    </div>
  </article>;
}

function Experience({ data, t, motion }) {
  return <section id="experience" className="section" aria-labelledby="experience-title"><div className="container">
    <Reveal motion={motion}><SectionHeading id="experience" number="02" eyebrow={t.experienceEyebrow} title={t.experienceTitle} description={t.experienceDesc} /></Reveal>
    <ol className="timeline">{data.map((item) => <li key={item.id}>
      <p className="timeline-date"><span><time dateTime={item.start.date}>{item.start.label}</time>{item.end && <> – <time dateTime={item.end.date}>{item.end.label}</time></>}</span>{item.duration && <span>{item.duration}</span>}</p>
      <div className="timeline-body"><h3>{item.role}</h3><p className="timeline-place">{item.organization}</p>
        {item.highlights && <ul>{item.highlights.map((text) => <li key={text}>{text}</li>)}</ul>}
        {item.certificate && <a className="project-code" href={assetUrl(item.certificate)} target="_blank" rel="noopener noreferrer" aria-label={`${item.certificateLabel ?? t.certificate}: ${item.role}`}>{item.certificateLabel ?? t.certificate}<Icon name="external" /></a>}
      </div>
    </li>)}</ol>
  </div></section>;
}

function Projects({ data, t, motion, onImage }) {
  const [filter, setFilter] = useState('all');
  const visible = data.filter((project) => filter === 'all' || project.category === filter);
  return <section id="projects" className="section projects-section" aria-labelledby="projects-title"><div className="container">
    <Reveal motion={motion}><SectionHeading id="projects" number="03" eyebrow={t.projectsEyebrow} title={t.projectsTitle} description={t.projectsDesc} /></Reveal>
    <div className="projects-toolbar"><div className="filters" role="group" aria-label={t.filterLabel}>{Object.entries(t.filters).map(([key, label]) => <button key={key} aria-pressed={key === filter} onClick={() => setFilter(key)}>{label}{key === 'all' && <span>{number(data.length)}</span>}</button>)}</div><span className="result-count mono" role="status">{number(visible.length)} {t.results}</span></div>
    <div className="projects-grid">{visible.map((project) => {
      const index = data.findIndex((item) => item.id === project.id);
      return <Reveal className={index < 2 ? 'featured-slot' : 'project-slot'} motion={motion} key={`${filter}-${project.id}`}><ProjectCard project={project} index={index} t={t} onImage={onImage} featured={index < 2} /></Reveal>;
    })}</div>
  </div></section>;
}

function Contact({ t }) {
  const [status, setStatus] = useState('');
  const [formReady, setFormReady] = useState(false);
  const messageField = useRef(null);
  useEffect(() => {
    if (messageField.current?.validity.customError) messageField.current.setCustomValidity(t.messageRequired);
  }, [t.messageRequired]);
  const copyEmail = async () => { try { await navigator.clipboard.writeText(profile.email); setStatus('copied'); } catch { setStatus('copyError'); } };
  const compose = (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const name = String(data.get('name') || '').trim();
    const email = String(data.get('email') || '').trim();
    const message = String(data.get('message') || '').trim();
    if (!message) {
      const field = form.elements.namedItem('message');
      field.setCustomValidity(t.messageRequired);
      field.reportValidity();
      field.focus();
      return;
    }
    if (!name || !email || !message) return;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(`${t.subject} ${name}`)}&body=${encodeURIComponent(`${t.name}: ${name}\n${t.email}: ${email}\n\n${message}`)}`;
    setFormReady(true);
  };
  return <section id="contact" className="section contact-section" aria-labelledby="contact-title"><div className="container">
    <SectionHeading id="contact" number="07" eyebrow={t.contactEyebrow} title={t.contactTitle} />
    <div className="contact-grid"><div className="contact-copy"><p className="availability"><span aria-hidden="true" />{t.roleLabel}</p><h3>{t.contactLead}</h3><p>{t.contactBody}</p>
      <div className="email-row"><a href={`mailto:${profile.email}`}>{profile.email}</a><button className="icon-button" onClick={copyEmail} aria-label={t.copyEmail} title={t.copyEmail}><Icon name={status === 'copied' ? 'check' : 'copy'} /></button></div><p className="contact-status" role="status">{t[status] || ''}</p>
      <div className="contact-socials"><ExternalLink href={profile.linkedin}>LinkedIn</ExternalLink><ExternalLink href={profile.github}>GitHub</ExternalLink></div>
    </div><form className="contact-form" onSubmit={compose}><h3>{t.formTitle}</h3><div className="form-row"><label>{t.name}<input name="name" autoComplete="name" required maxLength="120" pattern=".*\S.*" /></label><label>{t.email}<input type="email" name="email" autoComplete="email" required maxLength="200" /></label></div><label>{t.message}<textarea ref={messageField} name="message" rows="4" maxLength="3000" placeholder={t.placeholder} required onInput={(e) => e.currentTarget.setCustomValidity('')} /></label><button className="button button-primary" type="submit">{t.compose}<Icon name="mail" /></button><p className="form-hint">{t.formHint}</p><p role="status" className="form-status">{formReady ? t.formReady : ''}</p></form></div>
  </div></section>;
}

function CommandPalette({ t, cv, onClose }) {
  const [query, setQuery] = useState('');
  const items = [...sectionIds.map((id) => ({ label: t.nav[id], url: `#${id}` })), { label: `${t.cv} · PDF`, url: assetUrl(cv), external: true }];
  const normalized = (value) => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const filtered = items.filter((item) => normalized(item.label).includes(normalized(query)));
  const list = useRef(null);
  const focusResult = (index) => {
    const links = list.current?.querySelectorAll('a');
    if (links?.length) links[(index + links.length) % links.length].focus();
  };
  return <Modal title={t.commands} closeLabel={t.close} onClose={onClose} className="command-dialog"><label className="search-field"><Icon name="search" /><input data-modal-autofocus placeholder={t.search} aria-label={t.search} value={query} onChange={(e) => setQuery(e.target.value)} onKeyDown={(e) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); focusResult(e.key === 'ArrowDown' ? 0 : -1); }
    if (e.key === 'Enter') { e.preventDefault(); list.current?.querySelector('a')?.click(); }
  }} /></label><div className="command-results" ref={list}>{filtered.length ? filtered.map((item, i) => <a key={item.url} href={item.url} onClick={onClose} onKeyDown={(e) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); focusResult(i + (e.key === 'ArrowDown' ? 1 : -1)); }
  }} target={item.external ? '_blank' : undefined} rel={item.external ? 'noopener noreferrer' : undefined}>{item.label}<Icon name={item.external ? 'external' : 'arrow'} /></a>) : <p>{t.noResults}</p>}</div><p className="command-hint mono">↑ ↓ · Enter · Esc</p></Modal>;
}

export default function App() {
  const [theme, setTheme] = usePreference('theme', 'dark', ['dark', 'light']);
  const [lang, setLang] = usePreference('lang', 'es', ['es', 'en']);
  const [motionPreference, setMotionPreference] = usePreference('motion', 'on', ['on', 'off']);
  const reduced = useReducedMotion();
  const motion = !reduced && motionPreference === 'on';
  const [commands, setCommands] = useState(false);
  const [image, setImage] = useState(null);
  const { progress, active } = useReadingProgress(sectionIds);
  const t = getCopy(lang);
  const content = useMemo(() => getContent(lang), [lang]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#0d1512' : '#f0f1e9');
  }, [theme]);
  useEffect(() => { document.documentElement.lang = lang; document.title = `Jhoan Hernandez | ${lang === 'es' ? 'Desarrollo de software' : 'Software Developer'}`; }, [lang]);
  useEffect(() => { document.documentElement.dataset.motion = motion ? 'on' : 'off'; }, [motion]);
  useEffect(() => {
    const onKey = (e) => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); if (!image) setCommands((open) => !open); } };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [image]);

  return <>
    <div className="reading-progress" aria-hidden="true" ref={progress} />
    <a className="skip-link" href="#contenido">{t.skip}</a>
    <Header {...{ t, lang, setLang, theme, setTheme, motion, motionPreference, setMotionPreference, reduced, active }} onCommands={() => setCommands(true)} />
    <main id="contenido" tabIndex="-1">
      <div id="top" /><Hero t={t} cv={content.cv} />
      <section id="about" className="section about-section" aria-labelledby="about-title"><div className="container">
        <Reveal motion={motion}><SectionHeading id="about" number="01" eyebrow={t.aboutEyebrow} title={t.aboutTitle} /></Reveal>
        <div className="about-grid"><Reveal motion={motion}><h3 className="about-lead">{t.aboutLead}</h3><p>{t.aboutBody}</p><p className="about-note">{t.aboutNote}</p></Reveal><Reveal motion={motion} delay={80}><div className="evidence-grid"><a href="#projects"><strong>{number(content.projects.length)}</strong><span>{t.projectCount}<Icon /></span></a><a href="#certs"><strong>{number(content.certificates.length)}</strong><span>{t.certCount}<Icon /></span></a></div><div className="approach-note"><Icon name="layers" /><div><h3>{t.approach}</h3><p>{t.approachBody}</p></div></div></Reveal></div>
      </div></section>
      <Experience data={content.experience} t={t} motion={motion} />
      <Projects data={content.projects} t={t} motion={motion} onImage={setImage} />
      <section id="skills" className="section" aria-labelledby="skills-title"><div className="container"><Reveal motion={motion}><SectionHeading id="skills" number="04" eyebrow={t.skillsEyebrow} title={t.skillsTitle} description={t.skillsDesc} /></Reveal><div className="skills-grid">{content.skills.map((group, i) => <Reveal motion={motion} delay={(i % 3) * 60} key={group.id}><article className="skill-card"><div className="skill-title"><Icon name={['code', 'layers', 'database', 'code', 'layers', 'file'][i]} /><span className="mono">{number(i + 1)}</span></div><h3>{group.title}</h3><Tags items={group.items} />{group.note && <p>{group.note}</p>}</article></Reveal>)}</div></div></section>
      <section id="engineering" className="section method-section" aria-labelledby="engineering-title"><div className="container"><Reveal motion={motion}><SectionHeading id="engineering" number="05" eyebrow={t.methodEyebrow} title={t.methodTitle} description={t.methodDesc} /></Reveal><div className="method-grid">{content.engineering.map((step, i) => <Reveal motion={motion} delay={i * 70} key={step.id}><article className="method-step"><span className="method-number">{number(i + 1)}</span><h3>{step.title}</h3><p>{step.description}</p><Tags items={step.tags} /></article></Reveal>)}</div></div></section>
      <section id="certs" className="section" aria-labelledby="certs-title"><div className="container"><Reveal motion={motion}><SectionHeading id="certs" number="06" eyebrow={t.certsEyebrow} title={t.certsTitle} description={t.certsDesc} /></Reveal><div className="cert-grid">{content.certificates.map((cert, i) => <Reveal motion={motion} delay={(i % 3) * 60} key={cert.id}><article className="cert-card"><div className="cert-top"><Icon name="certificate" /><span className="mono">{number(i + 1)} / PDF</span></div><h3>{cert.title}</h3><p>{cert.meta}</p><a className="cert-preview" href={assetUrl(cert.pdf)} target="_blank" rel="noopener noreferrer" aria-label={`${cert.certificateLabel ?? t.certificate}: ${cert.title}`}><img src={assetUrl(cert.preview)} alt={`${t.preview} ${cert.title}`} loading="lazy" decoding="async" width="400" height="280" /><span>{cert.certificateLabel ?? t.certificate}<Icon name="external" /></span></a></article></Reveal>)}</div></div></section>
      <Contact t={t} />
    </main>
    <footer className="site-footer"><div className="container"><a className="footer-brand" href="#top">jh<span>.</span></a><p>© {new Date().getFullYear()} Mike Jhoan Hernandez Chala<span>{t.footer}</span></p><button className="footer-command" onClick={() => setCommands(true)}>{t.keyboard} <kbd>Ctrl / ⌘ K</kbd></button><a className="back-top" href="#top">{t.top}<Icon name="down" /></a></div></footer>
    {commands && <CommandPalette t={t} cv={content.cv} onClose={() => setCommands(false)} />}
    {image && <ImageGallery projects={content.projects} currentId={image} onChange={setImage} onClose={() => setImage(null)} t={t} />}
  </>;
}
