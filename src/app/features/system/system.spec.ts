import { TestBed } from '@angular/core/testing';
import { provideIcons } from '@ng-icons/core';
import { ICONS } from '../../core/icons';
import { System } from './system';

describe('System', () => {
  const render = async () => {
    TestBed.configureTestingModule({ providers: [provideIcons(ICONS)] });
    const fixture = TestBed.createComponent(System);
    await fixture.whenStable();
    const root: HTMLElement = fixture.nativeElement;
    const tabs = () => [...root.querySelectorAll<HTMLButtonElement>('[role="tab"]')];
    const visiblePanels = () => [...root.querySelectorAll('[role="tabpanel"]:not(.invisible)')];
    return { fixture, root, tabs, visiblePanels };
  };

  it('muestra solo el módulo seleccionado', async () => {
    const { fixture, tabs, visiblePanels } = await render();

    tabs()[2].click();
    await fixture.whenStable();

    expect(visiblePanels().map((panel) => panel.id)).toEqual(['panel-inventario']);
  });

  it('muestra los módulos al pulsar el botón y los vuelve a ocultar', async () => {
    const { fixture, root } = await render();
    const toggle = root.querySelector<HTMLButtonElement>('[aria-controls="modulos"]')!;
    const modules = root.querySelector('#modulos')!;

    expect(toggle.getAttribute('aria-expanded')).toBe('false');
    expect(modules.classList).toContain('invisible');

    toggle.click();
    await fixture.whenStable();
    expect(toggle.getAttribute('aria-expanded')).toBe('true');
    expect(modules.classList).not.toContain('invisible');
    expect(toggle.textContent).toContain('Ocultar módulos');

    toggle.click();
    await fixture.whenStable();
    expect(modules.classList).toContain('invisible');
  });

  it('cambia de pestaña con las flechas', async () => {
    const { fixture, tabs } = await render();

    tabs()[0].dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowLeft' }));
    await fixture.whenStable();

    expect(tabs().at(-1)?.getAttribute('aria-selected')).toBe('true');
  });

  it('ofrece la demo por WhatsApp', async () => {
    const { root } = await render();

    expect(root.querySelector('a[href^="https://wa.me/"]')?.getAttribute('href')).toContain('demo');
  });
});
