import { fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import App from '../src/App.jsx';
import ImageGallery from '../src/ImageGallery.jsx';
import { getCopy } from '../src/copy.js';

describe('Project screenshot gallery', () => {
  it('moves from GicaGen to GicaTesis in the same dialog and restores the original trigger on close', async () => {
    const user = userEvent.setup();
    render(<App />);
    const trigger = screen.getByRole('button', { name: 'Ampliar captura: GicaGen' });
    await user.click(trigger);
    const dialog = screen.getByRole('dialog', { name: 'GicaGen' });
    const next = within(dialog).getByRole('button', { name: 'Captura siguiente' });

    await user.click(next);

    expect(screen.getAllByRole('dialog')).toHaveLength(1);
    expect(screen.getByRole('dialog', { name: 'GicaTesis' })).toBe(dialog);
    expect(within(dialog).getByRole('img').getAttribute('src')).toBe('/img/gicatesis-app.png');
    expect(within(dialog).getByRole('status').textContent).toBe('GicaTesis: 02 / 05');
    expect(document.activeElement).toBe(next);
    expect(document.body.style.overflow).toBe('hidden');

    await user.click(within(dialog).getByRole('button', { name: 'Captura anterior' }));
    expect(screen.getByRole('dialog', { name: 'GicaGen' })).toBe(dialog);
    await user.click(within(dialog).getByRole('button', { name: 'Cerrar' }));
    expect(screen.queryByRole('dialog')).toBeNull();
    expect(document.activeElement).toBe(trigger);
    expect(document.body.style.overflow).toBe('');
  });

  it('cycles through exactly five real captures using arrows and exposes the matching original image link', async () => {
    const user = userEvent.setup();
    render(<App />);
    const trigger = screen.getByRole('button', { name: 'Ampliar captura: GicaGen' });
    await user.click(trigger);
    const dialog = screen.getByRole('dialog', { name: 'GicaGen' });
    const captures = [
      ['GicaGen', '/img/gicagen-app.png'],
      ['GicaTesis', '/img/gicatesis-app.png'],
      ['TourismCloud AI', '/img/tourismcloud-app.jpg'],
      ['Radar IA', '/img/radar-ia-dashboard.png'],
      ['Bazar · El Karnaval', '/img/bazar-karnaval.png'],
    ];

    for (const [index, [name, source]] of captures.entries()) {
      expect(screen.getAllByRole('dialog')).toHaveLength(1);
      expect(screen.getByRole('dialog', { name })).toBe(dialog);
      expect(within(dialog).getByRole('img').getAttribute('src')).toBe(source);
      expect(within(dialog).getByRole('status').textContent).toBe(`${name}: 0${index + 1} / 05`);
      const original = within(dialog).getByRole('link', { name: 'Abrir imagen original' });
      expect(original.getAttribute('href')).toBe(source);
      expect(original.getAttribute('target')).toBe('_blank');
      expect(original.rel.split(' ')).toEqual(expect.arrayContaining(['noopener', 'noreferrer']));
      await user.keyboard('{ArrowRight}');
    }

    // Schematic drawings are not screenshots and never become gallery items.
    expect(screen.getByRole('dialog', { name: 'GicaGen' })).toBe(dialog);
    await user.keyboard('{ArrowLeft}');
    expect(screen.getByRole('dialog', { name: 'Bazar · El Karnaval' })).toBe(dialog);
    await user.keyboard('{ArrowLeft}');
    expect(screen.getByRole('dialog', { name: 'Radar IA' })).toBe(dialog);
    fireEvent(dialog, new Event('cancel', { cancelable: true }));
    expect(screen.queryByRole('dialog')).toBeNull();
    expect(document.activeElement).toBe(trigger);
  });

  it('uses English controls and does not consume modified arrow shortcuts', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole('button', { name: 'Switch to English' }));
    await user.click(screen.getByRole('button', { name: 'Enlarge screenshot: GicaTesis' }));
    const dialog = screen.getByRole('dialog', { name: 'GicaTesis' });
    expect(within(dialog).getByRole('group', { name: 'Browse project screenshots' })).toBeTruthy();
    expect(within(dialog).getByRole('link', { name: 'Open original image' }).getAttribute('href')).toBe('/img/gicatesis-app.png');

    for (const modifier of ['altKey', 'ctrlKey', 'metaKey', 'shiftKey']) {
      const event = new KeyboardEvent('keydown', { key: 'ArrowRight', [modifier]: true, bubbles: true, cancelable: true });
      fireEvent(dialog, event);
      expect(event.defaultPrevented).toBe(false);
      expect(screen.getByRole('dialog', { name: 'GicaTesis' })).toBe(dialog);
    }
    await user.click(within(dialog).getByRole('button', { name: 'Next screenshot' }));
    expect(screen.getByRole('dialog', { name: 'TourismCloud AI' })).toBe(dialog);
  });

  it('disables browsing buttons when only one screenshot exists', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    const onClose = vi.fn();
    render(<ImageGallery
      projects={[
        { id: 'capture', name: 'Only capture', image: '/img/only.png', imageAlt: 'Only application capture' },
        { id: 'research', name: 'Research', image: null },
      ]}
      currentId="capture"
      onChange={onChange}
      onClose={onClose}
      t={getCopy('en')}
    />);
    const dialog = screen.getByRole('dialog', { name: 'Only capture' });
    expect(within(dialog).getByRole('status').textContent).toBe('Only capture: 01 / 01');
    for (const name of ['Previous screenshot', 'Next screenshot']) {
      const button = within(dialog).getByRole('button', { name });
      expect(button.disabled).toBe(true);
      await user.click(button);
    }
    expect(onChange).not.toHaveBeenCalled();
    await user.click(within(dialog).getByRole('button', { name: 'Close' }));
    expect(onClose).toHaveBeenCalledOnce();
  });
});
