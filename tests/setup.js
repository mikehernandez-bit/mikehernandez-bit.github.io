import { cleanup } from "@testing-library/react";
import { afterEach, beforeEach, vi } from "vitest";

let reducedMotion = false;
let desktop = false;
const queries = new Set();
const matches = (media) => media === '(prefers-reduced-motion: reduce)' ? reducedMotion : media === '(min-width: 721px)' ? desktop : false;
const originalShowModal = Object.getOwnPropertyDescriptor(HTMLDialogElement.prototype, 'showModal');
const originalClose = Object.getOwnPropertyDescriptor(HTMLDialogElement.prototype, 'close');

export function setReducedMotion(value) {
  reducedMotion = value;
  for (const query of queries) {
    query.matches = matches(query.media);
    query.dispatchEvent(new Event("change"));
  }
}

export function setDesktop(value) {
  desktop = value;
  for (const query of queries) {
    query.matches = matches(query.media);
    query.dispatchEvent(new Event('change'));
  }
}

beforeEach(() => {
  localStorage.clear();
  document.documentElement.lang = "es";
  delete document.documentElement.dataset.theme;
  delete document.documentElement.dataset.motion;
  document.body.style.overflow = "";
  reducedMotion = false;
  desktop = false;
  queries.clear();

  vi.stubGlobal("matchMedia", (media) => {
    const query = new EventTarget();
    Object.assign(query, { media, matches: matches(media) });
    queries.add(query);
    return query;
  });
  // jsdom has no layout engine. These observers must not invent geometry.
  vi.stubGlobal("ResizeObserver", class {
    observe() {}
    unobserve() {}
    disconnect() {}
  });

  // Native modal opening/focus and cancel dispatch are not implemented by jsdom.
  // Application cleanup, including focus restoration, is deliberately not shimmed.
  Object.defineProperty(HTMLDialogElement.prototype, 'showModal', { configurable: true, writable: true, value: function () {
    this.open = true;
    (this.querySelector("[autofocus]") || this.querySelector("button, input, a[href]"))?.focus();
  } });
  Object.defineProperty(HTMLDialogElement.prototype, 'close', { configurable: true, writable: true, value: function () {
    this.open = false;
  } });
});

afterEach(() => {
  cleanup();
  for (const [name, descriptor] of [['showModal', originalShowModal], ['close', originalClose]]) {
    if (descriptor) Object.defineProperty(HTMLDialogElement.prototype, name, descriptor);
    else delete HTMLDialogElement.prototype[name];
  }
  vi.unstubAllGlobals();
});
