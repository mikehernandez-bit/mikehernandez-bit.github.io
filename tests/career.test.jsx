import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import App from '../src/App.jsx';
import { getContent } from '../src/data.js';

// Text of every string in the content, whatever its depth.
const strings = (value) => typeof value === 'string' ? [value] : value && typeof value === 'object' ? Object.values(value).flatMap(strings) : [];
const shape = (value) => Array.isArray(value) ? value.map(shape) : value && typeof value === 'object' ? Object.fromEntries(Object.keys(value).sort().map((key) => [key, shape(value[key])])) : typeof value;

describe('Graduate profile', () => {
  it('lists the internship and both academic stays with machine-readable dates', () => {
    render(<App />);
    const section = screen.getByRole('region', { name: /Experiencia/ });
    expect(within(section).getAllByRole('heading', { level: 3 }).map((item) => item.textContent)).toEqual([
      'Practicante preprofesional, Área de Sistemas y TICS',
      'Pasantía internacional de investigación',
      'Pasantía nacional universitaria',
    ]);
    expect([...section.querySelectorAll('time')].map((item) => item.dateTime)).toEqual(['2026-01-12', '2026-08-01', '2026-11', '2025-09']);
    expect(within(section).getByText('600 horas')).toBeTruthy();
    const record = 'https://gicaingenieros.com/certificados/practicantes-sistemas/constancia_practicas-hernandez_chala.pdf';
    expect(within(section).getByRole('link', { name: 'Ver constancia: Practicante preprofesional, Área de Sistemas y TICS' }).getAttribute('href')).toBe(record);
    expect(screen.getByRole('link', { name: 'Ver constancia: Constancia de prácticas preprofesionales' }).getAttribute('href')).toBe(record);
    expect(within(section).getByRole('link', { name: 'Ver certificado: Pasantía internacional de investigación' }).getAttribute('href')).toBe('/certs/pasantia-hokkaido.pdf');
    expect(within(section).getByRole('link', { name: 'Ver certificado: Pasantía nacional universitaria' }).getAttribute('href')).toBe('/certs/pasantia-uns.pdf');
  });

  it('offers the résumé in the selected language in the header and in quick navigation', async () => {
    const user = userEvent.setup();
    render(<App />);
    expect(screen.getByRole('link', { name: 'Ver CV' }).getAttribute('href')).toBe('/docs/CV-Jhoan-Hernandez.pdf');
    await user.click(screen.getByRole('button', { name: 'Switch to English' }));
    expect(screen.getByRole('link', { name: 'View CV' }).getAttribute('href')).toBe('/docs/CV-Jhoan-Hernandez-EN.pdf');
    expect(screen.getByText('PDF · English')).toBeTruthy();
    expect(screen.getByRole('region', { name: /Experience/ })).toBeTruthy();
    await user.click(screen.getByRole('button', { name: 'Quick navigation' }));
    const dialog = screen.getByRole('dialog', { name: 'Quick navigation' });
    expect(within(dialog).getByRole('link', { name: /View CV/ }).getAttribute('href')).toBe('/docs/CV-Jhoan-Hernandez-EN.pdf');
  });

  it('gives each project without a screenshot its own drawing and caption', () => {
    render(<App />);
    const captions = ['Visión por computadora', 'Recorrido de una solicitud', 'Registro desde el teléfono', 'Una palabra nueva por oración'];
    const drawings = captions.map((caption) => screen.getByText(caption, { selector: '.research-visual .mono' }).parentElement.querySelector('svg'));
    for (const drawing of drawings) expect(drawing.getAttribute('aria-hidden')).toBe('true');
    expect(new Set(drawings.map((drawing) => drawing.innerHTML)).size).toBe(captions.length);
  });

  it('keeps both languages complete and free of unverified claims', () => {
    const [es, en] = ['es', 'en'].map(getContent);
    expect(shape(en)).toEqual(shape(es));
    for (const text of [...strings(es), ...strings(en)]) expect(text).not.toMatch(/45 ?h|45 hours|estudiante de ingeniería|engineering student/i);
  });
});
