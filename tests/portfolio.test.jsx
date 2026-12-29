import { act, fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import App from "../src/App.jsx";
import { setDesktop, setReducedMotion } from "./setup.js";

describe("Portfolio recruiter interactions", () => {
  it("translates project content and keeps the selected filter when switching to English", async () => {
    const user = userEvent.setup();
    render(<App />);
    const projects = screen.getByRole("region", { name: /Código en contexto/ });
    await user.click(within(projects).getByRole("button", { name: "Backend + IA" }));
    expect(within(projects).getAllByRole("article")).toHaveLength(2);
    expect(within(projects).getByText("Formatos universitarios con una estructura consistente.")).toBeTruthy();

    await user.click(screen.getByRole("button", { name: "Switch to English" }));

    const translated = screen.getByRole("region", { name: /Code in context/ });
    expect(document.documentElement.lang).toBe("en");
    expect(localStorage.getItem("lang")).toBe("en");
    expect(within(translated).getByRole("button", { name: "Backend + AI" }).getAttribute("aria-pressed")).toBe("true");
    expect(within(translated).getAllByRole("article")).toHaveLength(2);
    expect(within(translated).getByText("University templates with a consistent structure.")).toBeTruthy();
    expect(within(translated).getByRole("status").textContent).toBe("02 projects visible");
    expect(screen.queryByText("Formatos universitarios con una estructura consistente.")).toBeNull();
    expect(screen.getByRole("button", { name: "Cambiar a español" })).toBeTruthy();
  });

  it("lets a recruiter narrow ten projects to two backend, five web, one mobile, or two research cases", async () => {
    const user = userEvent.setup();
    render(<App />);
    const projects = screen.getByRole("region", { name: /Código en contexto/ });
    const cards = () => within(projects).getAllByRole("article");
    expect(cards()).toHaveLength(10);

    await user.click(within(projects).getByRole("button", { name: "Backend + IA" }));
    expect(cards()).toHaveLength(2);
    expect(within(projects).getByRole("heading", { name: "GicaGen.", level: 3 })).toBeTruthy();
    expect(within(projects).getByRole("heading", { name: "GicaTesis.", level: 3 })).toBeTruthy();
    expect(within(projects).queryByRole("heading", { name: "Radar IA." })).toBeNull();

    await user.click(within(projects).getByRole("button", { name: "Web + datos" }));
    expect(cards()).toHaveLength(5);
    expect(within(projects).getByRole("heading", { name: "TourismCloud AI.", level: 3 })).toBeTruthy();
    expect(within(projects).getByRole("heading", { name: "SIGET-UNS.", level: 3 })).toBeTruthy();
    expect(within(projects).getByRole("heading", { name: "Radar IA.", level: 3 })).toBeTruthy();
    expect(within(projects).getByRole("heading", { name: "Bazar · El Karnaval.", level: 3 })).toBeTruthy();
    expect(within(projects).getByRole("heading", { name: "Portafolio profesional.", level: 3 })).toBeTruthy();

    await user.click(within(projects).getByRole("button", { name: "Móvil" }));
    expect(cards()).toHaveLength(1);
    expect(within(projects).getByRole("heading", { name: "AlCéntimo.", level: 3 })).toBeTruthy();

    await user.click(within(projects).getByRole("button", { name: "Investigación" }));
    expect(cards()).toHaveLength(2);
    expect(within(projects).getByRole("heading", { name: "Recomendador de vocabulario.", level: 3 })).toBeTruthy();
    expect(within(projects).getByRole("heading", { name: "YOLO · EPP.", level: 3 })).toBeTruthy();
    expect(within(projects).getByRole("status").textContent).toBe("02 proyectos visibles");

    await user.click(within(projects).getByRole("button", { name: /^Todos/ }));
    expect(cards()).toHaveLength(10);
  });

  it("closes the expanded menu with Escape and returns focus to its trigger", async () => {
    const user = userEvent.setup();
    render(<App />);
    const trigger = screen.getByRole("button", { name: "Menú" });
    const menu = document.getElementById(trigger.getAttribute("aria-controls"));
    expect(menu.hidden).toBe(true);

    await user.click(trigger);
    expect(trigger.getAttribute("aria-expanded")).toBe("true");
    expect(menu.hidden).toBe(false);
    within(menu).getByRole("link", { name: /Proyectos/ }).focus();
    await user.keyboard("{Escape}");

    expect(menu.hidden).toBe(true);
    expect(trigger.getAttribute("aria-expanded")).toBe("false");
    expect(document.activeElement).toBe(trigger);
  });

  it.each(["close button", "native cancel event"])("enlarges a real screenshot and restores focus after the %s", async (method) => {
    const user = userEvent.setup();
    render(<App />);
    const trigger = screen.getByRole("button", { name: "Ampliar captura: GicaGen" });
    await user.click(trigger);
    const dialog = screen.getByRole("dialog", { name: "GicaGen" });
    const image = within(dialog).getByRole("img", { name: /Captura real del panel de GicaGen/ });
    expect(image.getAttribute("src")).toBe("/img/gicagen-app.png");
    expect(document.body.style.overflow).toBe("hidden");

    if (method === "close button") await user.click(within(dialog).getByRole("button", { name: "Cerrar" }));
    else fireEvent(dialog, new Event("cancel", { cancelable: true }));

    expect(screen.queryByRole("dialog")).toBeNull();
    expect(document.body.style.overflow).toBe("");
    expect(document.activeElement).toBe(trigger);
  });

  it('closes the mobile menu when the viewport becomes desktop-sized', async () => {
    const user = userEvent.setup();
    render(<App />);
    const trigger = screen.getByRole('button', { name: 'Menú' });
    await user.click(trigger);
    act(() => setDesktop(true));
    expect(trigger.getAttribute('aria-expanded')).toBe('false');
    expect(document.getElementById('mobile-menu').hidden).toBe(true);
  });

  it('moves actual focus through quick navigation results and restores the trigger on close', async () => {
    const user = userEvent.setup();
    render(<App />);
    const trigger = screen.getByRole('button', { name: 'Navegación rápida' });
    await user.click(trigger);
    const dialog = screen.getByRole('dialog', { name: 'Navegación rápida' });
    const search = within(dialog).getByRole('textbox', { name: 'Buscar sección o acción' });
    expect(document.activeElement).toBe(search);
    await user.keyboard('{ArrowDown}');
    expect(document.activeElement).toBe(within(dialog).getByRole('link', { name: 'Perfil' }));
    await user.keyboard('{ArrowDown}');
    expect(document.activeElement).toBe(within(dialog).getByRole('link', { name: 'Experiencia' }));
    await user.click(search);
    await user.type(search, 'formacion');
    expect(within(dialog).getAllByRole('link')).toHaveLength(1);
    await user.keyboard('{ArrowDown}');
    expect(document.activeElement).toBe(within(dialog).getByRole('link', { name: 'Formación' }));
    fireEvent(dialog, new Event('cancel', { cancelable: true }));
    expect(document.activeElement).toBe(trigger);
  });

  it('reports a whitespace-only message and clears that error when edited', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.type(screen.getByRole('textbox', { name: 'Tu nombre' }), 'Ana');
    await user.type(screen.getByRole('textbox', { name: 'Tu correo' }), 'ana@example.com');
    const message = screen.getByRole('textbox', { name: 'Mensaje' });
    await user.type(message, '   ');
    await user.click(screen.getByRole('button', { name: 'Preparar correo' }));
    expect(message.validity.customError).toBe(true);
    expect(message.validationMessage).toBe('Escribe un mensaje antes de preparar el correo.');
    expect(document.activeElement).toBe(message);
    await user.click(screen.getByRole('button', { name: 'Switch to English' }));
    expect(message.validationMessage).toBe('Write a message before preparing your email.');
    await user.click(message);
    await user.type(message, 'Una oportunidad para tu perfil');
    expect(message.validity.valid).toBe(true);
  });

  it('keeps copy feedback translated and handles clipboard failure without losing contact details', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole('button', { name: 'Copiar correo' }));
    expect(screen.getByText('Correo copiado')).toBeTruthy();
    expect(await navigator.clipboard.readText()).toBe('ing.mikehernandez@gmail.com');
    await user.click(screen.getByRole('button', { name: 'Switch to English' }));
    expect(screen.getByText('Email copied')).toBeTruthy();
    vi.spyOn(navigator.clipboard, 'writeText').mockRejectedValueOnce(new Error('Permission denied'));
    await user.click(screen.getByRole('button', { name: 'Copy email' }));
    expect(screen.getByText('Could not copy. Select the email address or open the link.')).toBeTruthy();
    expect(screen.getByRole('link', { name: 'ing.mikehernandez@gmail.com' }).getAttribute('href')).toBe('mailto:ing.mikehernandez@gmail.com');
  });

  it('restores a saved light theme and keeps the page usable when storage is blocked', () => {
    localStorage.setItem('theme', 'light');
    const visit = render(<App />);
    expect(document.documentElement.dataset.theme).toBe('light');
    visit.unmount();
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => { throw new Error('Blocked'); });
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => { throw new Error('Blocked'); });
    render(<App />);
    expect(document.documentElement.dataset.theme).toBe('dark');
    expect(screen.getByRole('button', { name: 'Switch to English' })).toBeTruthy();
    expect(screen.getByRole('heading', { name: /Hola, soy/, level: 1 })).toBeTruthy();
  });

  it("recovers from an invalid stored language with usable Spanish content", () => {
    localStorage.setItem("lang", "fr-invalid");
    render(<App />);
    expect(screen.getByRole("heading", { name: /Hola, soy/, level: 1 })).toBeTruthy();
    expect(screen.getByRole("region", { name: /Código en contexto/ })).toBeTruthy();
    expect(document.documentElement.lang).toBe("es");
    expect(localStorage.getItem("lang")).toBe("es");
  });

  it("persists an explicit motion pause across visits and lets the user enable it again", async () => {
    const user = userEvent.setup();
    const firstVisit = render(<App />);
    await user.click(screen.getByRole("button", { name: "Pausar animaciones" }));
    expect(document.documentElement.dataset.motion).toBe("off");
    expect(localStorage.getItem("motion")).toBe("off");
    expect(screen.getByRole("button", { name: "Activar animaciones" }).hasAttribute("aria-pressed")).toBe(false);

    firstVisit.unmount();
    render(<App />);
    expect(document.documentElement.dataset.motion).toBe("off");
    await user.click(screen.getByRole("button", { name: "Activar animaciones" }));
    expect(document.documentElement.dataset.motion).toBe("on");
    expect(localStorage.getItem("motion")).toBe("on");
  });

  it("honors the system reduced-motion preference when it changes during a visit", async () => {
    const user = userEvent.setup();
    render(<App />);
    act(() => setReducedMotion(true));
    const locked = screen.getByRole("button", { name: "Movimiento reducido por tu sistema" });
    expect(locked.disabled).toBe(true);
    expect(document.documentElement.dataset.motion).toBe("off");
    await user.click(locked);
    expect(document.documentElement.dataset.motion).toBe("off");

    act(() => setReducedMotion(false));
    expect(screen.getByRole("button", { name: "Pausar animaciones" }).disabled).toBe(false);
    expect(document.documentElement.dataset.motion).toBe("on");
  });
});
