import { useEffect, useRef } from 'react';

export const assetUrl = (path) => /^https?:/.test(path) ? path : `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`;

const paths = {
  arrow: <path d="M5 12h14m-6-6 6 6-6 6" />,
  external: <><path d="M8 5H5v14h14v-3M12 5h7v7M10 14l9-9" /></>,
  down: <path d="M12 4v16m-6-6 6 6 6-6" />,
  sun: <><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" /></>,
  moon: <path d="M20.5 14A9 9 0 0 1 10 3a9 9 0 1 0 10.5 11Z" />,
  close: <path d="m6 6 12 12M6 18 18 6" />,
  menu: <path d="M4 8h16M4 16h16" />,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 6 9 7 9-7" /></>,
  copy: <><rect x="8" y="8" width="12" height="12" rx="2" /><path d="M16 8V4H4v12h4" /></>,
  check: <path d="m5 12 4 4L19 6" />,
  pause: <path d="M8 5v14M16 5v14" />,
  play: <path d="m8 5 11 7-11 7Z" />,
  search: <><circle cx="10" cy="10" r="6" /><path d="m15 15 6 6" /></>,
  code: <path d="m7 7-5 5 5 5m10-10 5 5-5 5M14 4l-4 16" />,
  database: <><ellipse cx="12" cy="5" rx="8" ry="3" /><path d="M4 5v14c0 4 16 4 16 0V5M4 12c0 4 16 4 16 0" /></>,
  layers: <><path d="m12 3 10 6-10 6L2 9Zm-9 11 9 6 9-6M3 18l9 5 9-5" /></>,
  certificate: <><circle cx="12" cy="9" r="6" /><path d="m8 14-2 8 6-3 6 3-2-8m-7-5 2 2 4-4" /></>,
  expand: <path d="M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5" />,
  file: <><path d="M14 2H5v20h14V7Zm0 0v5h5M8 12h8m-8 4h8" /></>,
};
export function Icon({ name = 'arrow', className = '' }) {
  return <svg className={`icon ${className}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name] || paths.arrow}</svg>;
}

// Visible by default. Unsupported observers/animations never hide content.
export function Reveal({ children, motion, delay = 0, className = '' }) {
  const ref = useRef(null);
  useEffect(() => {
    const element = ref.current;
    if (!motion || !element?.animate || !('IntersectionObserver' in window)) return;
    let animation;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      animation = element.animate([
        { opacity: .15, transform: 'translateY(20px)' },
        { opacity: 1, transform: 'translateY(0)' },
      ], { duration: 560, delay, easing: 'cubic-bezier(.2,.7,.25,1)', fill: 'backwards' });
      observer.disconnect();
    }, { threshold: 0, rootMargin: '0px 0px -28px 0px' });
    observer.observe(element);
    return () => { observer.disconnect(); animation?.cancel(); };
  }, [motion, delay]);
  return <div ref={ref} className={className}>{children}</div>;
}

export function Modal({ title, closeLabel, onClose, onKeyDown, children, className = '' }) {
  const ref = useRef(null);
  useEffect(() => {
    const previous = document.activeElement;
    const dialog = ref.current;
    dialog.showModal();
    dialog.querySelector('[data-modal-autofocus]')?.focus();
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { dialog.close(); document.body.style.overflow = overflow; if (previous?.isConnected) previous.focus({ preventScroll: true }); };
  }, []);
  return <dialog ref={ref} className={`dialog ${className}`} aria-label={title} onKeyDown={onKeyDown} onCancel={(e) => { e.preventDefault(); onClose(); }} onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
    <div className="dialog__content">
      <header className="dialog__header"><h2>{title}</h2><button className="icon-button" aria-label={closeLabel} onClick={onClose}><Icon name="close" /></button></header>
      {children}
    </div>
  </dialog>;
}

export function SectionHeading({ id, number, eyebrow, title, description }) {
  return <header className="section-heading"><div><p className="eyebrow"><span>{number}</span> / {eyebrow}</p><h2 id={`${id}-title`}>{title}<span className="accent">.</span></h2></div>{description && <p className="section-description">{description}</p>}</header>;
}

export function Tags({ items }) { return <ul className="tags" aria-label="Stack">{items.map((item) => <li key={item}>{item}</li>)}</ul>; }
