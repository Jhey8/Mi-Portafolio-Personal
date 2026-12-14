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
