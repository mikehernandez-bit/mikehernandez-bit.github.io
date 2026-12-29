import { act, fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { useReadingProgress, useVisibility } from '../src/hooks.js';

const sections = ['first', 'second'];

function ReadingHarness() {
  const { progress, active } = useReadingProgress(sections);
  return <><div ref={progress} data-testid="progress" /><output>{active}</output></>;
}

function VisibilityHarness() {
  const { ref, isVisible } = useVisibility();
  return <div ref={ref} data-testid="decoration" data-running={isVisible} />;
}

function controlledFrames() {
  const pending = new Map();
  let next = 0;
  const request = vi.fn((callback) => {
    const id = ++next;
    pending.set(id, callback);
    return id;
  });
  const cancel = vi.fn((id) => pending.delete(id));
  vi.stubGlobal('requestAnimationFrame', request);
  vi.stubGlobal('cancelAnimationFrame', cancel);
  return {
    request, cancel, pending,
    flush() {
      const callbacks = [...pending.values()];
      pending.clear();
      act(() => callbacks.forEach((callback) => callback(0)));
    },
  };
}

function scrollGeometry(height = 1500) {
  vi.stubGlobal('innerHeight', 500);
  vi.stubGlobal('scrollY', 0);
  return vi.spyOn(document.documentElement, 'scrollHeight', 'get').mockReturnValue(height);
}

describe('Reading progress', () => {
  it('keeps scroll and resize updates working without ResizeObserver', () => {
    vi.stubGlobal('ResizeObserver', undefined);
    scrollGeometry();
    const frames = controlledFrames();
    const { unmount } = render(<ReadingHarness />);
    expect(screen.getByTestId('progress').style.transform).toBe('scaleX(0)');
    vi.stubGlobal('scrollY', 500);
    fireEvent.scroll(window);
    frames.flush();
    expect(screen.getByTestId('progress').style.transform).toBe('scaleX(0.5)');
    vi.stubGlobal('innerHeight', 1000);
    fireEvent.resize(window);
    frames.flush();
    expect(screen.getByTestId('progress').style.transform).toBe('scaleX(1)');
    expect(() => unmount()).not.toThrow();
  });

  it('clamps progress for overscroll and documents shorter than the viewport', () => {
    const height = scrollGeometry();
    const frames = controlledFrames();
    render(<ReadingHarness />);
    for (const [position, expected] of [[-200, 0], [250, 0.25], [2000, 1]]) {
      vi.stubGlobal('scrollY', position);
      fireEvent.scroll(window);
      frames.flush();
      expect(screen.getByTestId('progress').style.transform).toBe(`scaleX(${expected})`);
    }
    height.mockReturnValue(200);
    fireEvent.resize(window);
    frames.flush();
    expect(screen.getByTestId('progress').style.transform).toBe('scaleX(0)');
  });

  it('batches events into one frame and removes pending work on unmount', () => {
    scrollGeometry();
    const frames = controlledFrames();
    let resized;
    const disconnect = vi.fn();
    const observe = vi.fn();
    vi.stubGlobal('ResizeObserver', class {
      constructor(callback) { resized = callback; }
      observe = observe;
      disconnect = disconnect;
    });
    const { unmount } = render(<ReadingHarness />);
    expect(observe).toHaveBeenCalledWith(document.body);
    fireEvent.scroll(window);
    fireEvent.resize(window);
    resized();
    expect(frames.request).toHaveBeenCalledTimes(1);
    frames.flush();
    fireEvent.scroll(window);
    expect(frames.request).toHaveBeenCalledTimes(2);
    unmount();
    expect(disconnect).toHaveBeenCalledTimes(1);
    expect(frames.cancel).toHaveBeenCalledWith(2);
    expect(frames.pending.size).toBe(0);
    fireEvent.scroll(window);
    fireEvent.resize(window);
    expect(frames.request).toHaveBeenCalledTimes(2);
  });

  it('marks the last section crossing the reading threshold as active', () => {
    scrollGeometry();
    const frames = controlledFrames();
    const positions = { first: 100, second: 220 };
    vi.spyOn(document, 'getElementById').mockImplementation((id) => ({ getBoundingClientRect: () => ({ top: positions[id] }) }));
    render(<ReadingHarness />);
    expect(screen.getByRole('status').textContent).toBe('first');
    positions.second = 150;
    fireEvent.scroll(window);
    frames.flush();
    expect(screen.getByRole('status').textContent).toBe('second');
    positions.first = 220;
    positions.second = 500;
    fireEvent.scroll(window);
    frames.flush();
    expect(screen.getByRole('status').textContent).toBe('top');
  });
});

describe('Decorative motion visibility', () => {
  it('pauses offscreen and in hidden tabs, then resumes only if both are visible', () => {
    const visibility = vi.spyOn(document, 'visibilityState', 'get').mockReturnValue('visible');
    let intersect;
    const observe = vi.fn();
    const disconnect = vi.fn();
    vi.stubGlobal('IntersectionObserver', class {
      constructor(callback) { intersect = callback; }
      observe = observe;
      disconnect = disconnect;
    });
    const { unmount } = render(<VisibilityHarness />);
    const target = screen.getByTestId('decoration');
    const running = () => target.getAttribute('data-running');
    expect(observe).toHaveBeenCalledWith(target);
    expect(running()).toBe('true');
    act(() => intersect([{ target, isIntersecting: false }]));
    expect(running()).toBe('false');
    visibility.mockReturnValue('hidden');
    fireEvent(document, new Event('visibilitychange'));
    act(() => intersect([{ target, isIntersecting: true }]));
    expect(running()).toBe('false');
    visibility.mockReturnValue('visible');
    fireEvent(document, new Event('visibilitychange'));
    expect(running()).toBe('true');
    const remove = vi.spyOn(document, 'removeEventListener');
    unmount();
    expect(disconnect).toHaveBeenCalledTimes(1);
    expect(remove).toHaveBeenCalledWith('visibilitychange', expect.any(Function));
  });

  it('falls back to visible without IntersectionObserver and still respects hidden tabs', () => {
    vi.stubGlobal('IntersectionObserver', undefined);
    const visibility = vi.spyOn(document, 'visibilityState', 'get').mockReturnValue('visible');
    render(<VisibilityHarness />);
    expect(screen.getByTestId('decoration').getAttribute('data-running')).toBe('true');
    visibility.mockReturnValue('hidden');
    fireEvent(document, new Event('visibilitychange'));
    expect(screen.getByTestId('decoration').getAttribute('data-running')).toBe('false');
  });
});
