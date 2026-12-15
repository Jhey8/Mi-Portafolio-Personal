import { TestBed } from '@angular/core/testing';
import { provideIcons } from '@ng-icons/core';
import { ICONS } from '../../core/icons';
import { Header } from './header';

describe('Header', () => {
  const render = async () => {
    TestBed.configureTestingModule({ providers: [provideIcons(ICONS)] });
    const fixture = TestBed.createComponent(Header);
    await fixture.whenStable();
    const root: HTMLElement = fixture.nativeElement;
    const button = root.querySelector<HTMLButtonElement>('[aria-controls="menu-principal"]')!;
    const menu = root.querySelector<HTMLElement>('#menu-principal')!;
    return { fixture, button, menu };
  };

  it('abre el menú con el botón y lo cierra al elegir un enlace', async () => {
    const { fixture, button, menu } = await render();
    expect(menu.hidden).toBe(true);

    button.click();
    await fixture.whenStable();
    expect(menu.hidden).toBe(false);
    expect(button.getAttribute('aria-expanded')).toBe('true');

    menu.querySelector('a')!.click();
    await fixture.whenStable();
    expect(menu.hidden).toBe(true);
  });

  it('cierra el menú con Escape', async () => {
    const { fixture, button, menu } = await render();

    button.click();
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    await fixture.whenStable();

    expect(menu.hidden).toBe(true);
  });
});
