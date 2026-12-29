import { useEffect, useRef, useState } from 'react';

export function usePreference(key, fallback, allowed) {
  const [value, setValue] = useState(() => {
    try { const saved = localStorage.getItem(key); return allowed.includes(saved) ? saved : fallback; }
    catch { return fallback; }
  });
  useEffect(() => { try { localStorage.setItem(key, value); } catch { /* Preferences are optional. */ } }, [key, value]);
  return [value, setValue];
}

export function useReducedMotion() {
  const [reduced, setReduced] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(query.matches);
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);
  return reduced;
}

// Read scroll once per frame; only small decorative elements are updated.
export function useReadingProgress(ids) {
  const progress = useRef(null);
  const [active, setActive] = useState('top');
  useEffect(() => {
    let frame;
    const update = () => {
      frame = null;
      const height = document.documentElement.scrollHeight - window.innerHeight;
      if (progress.current) progress.current.style.transform = `scaleX(${height > 0 ? Math.min(1, Math.max(0, window.scrollY / height)) : 0})`;
      let current = 'top';
      for (const id of ids) {
        if (document.getElementById(id)?.getBoundingClientRect().top <= window.innerHeight * .38) current = id;
      }
      setActive(current);
    };
    const schedule = () => { if (frame == null) frame = requestAnimationFrame(update); };
    const resize = typeof ResizeObserver === 'function' ? new ResizeObserver(schedule) : null;
    resize?.observe(document.body);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    update();
    return () => {
      if (frame != null) cancelAnimationFrame(frame);
      resize?.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [ids]);
  return { progress, active };
}

// Pause decorative motion when its section is offscreen or the tab is hidden.
// Without IntersectionObserver, preserve the visible-content fallback.
export function useVisibility() {
  const ref = useRef(null);
  const [inViewport, setInViewport] = useState(true);
  const [pageVisible, setPageVisible] = useState(() => document.visibilityState !== 'hidden');
  useEffect(() => {
    const updatePage = () => setPageVisible(document.visibilityState !== 'hidden');
    document.addEventListener('visibilitychange', updatePage);
    updatePage();
    const observer = typeof IntersectionObserver === 'function' ? new IntersectionObserver((entries) => {
      const entry = entries.find((item) => item.target === ref.current);
      if (entry) setInViewport(entry.isIntersecting);
    }) : null;
    if (ref.current) observer?.observe(ref.current);
    return () => {
      observer?.disconnect();
      document.removeEventListener('visibilitychange', updatePage);
    };
  }, []);
  return { ref, isVisible: inViewport && pageVisible };
}
