import { TestBed } from '@angular/core/testing';
import { provideIcons } from '@ng-icons/core';
import { ICONS } from '../../core/icons';
import { Projects } from './projects';

describe('Projects', () => {
  it('abre los detalles y recorre las pantallas con flechas y miniaturas', async () => {
    // jsdom no implementa los popovers.
    const showPopover = vi.fn();
    HTMLElement.prototype.showPopover = showPopover;
    TestBed.configureTestingModule({ providers: [provideIcons(ICONS)] });
    const fixture = TestBed.createComponent(Projects);
    await fixture.whenStable();
    const root: HTMLElement = fixture.nativeElement;
    const current = () => root.querySelector('app-project-details dialog img')?.getAttribute('src');
    const click = async (selector: string) => {
      root.querySelector<HTMLButtonElement>(selector)!.click();
      await fixture.whenStable();
    };

    expect(root.querySelector('article h3')?.textContent).toContain('Gym Tracker');
    const verDetalles = [...root.querySelectorAll<HTMLButtonElement>('article button')].find(
      (button) => button.textContent?.includes('Ver detalles'),
    );
    verDetalles!.click();
    await fixture.whenStable();

    expect(showPopover).toHaveBeenCalledTimes(1);
    expect(document.documentElement.style.overflow).toBe('hidden');
    expect(root.querySelectorAll('[aria-label="Pantallas de Gym Tracker"] button')).toHaveLength(7);
    expect(current()).toBe('img/gym/resumen.webp');

    await click('[aria-label="Ver pantalla: Logros"]');
    expect(current()).toBe('img/gym/logros.webp');

    // Desde la primera, "anterior" vuelve a la última.
    await click('[aria-label="Ver pantalla: Resumen"]');
    await click('[aria-label="Pantalla anterior"]');
    expect(current()).toBe('img/gym/resumen-oscuro.webp');

    const closed = Object.assign(new Event('toggle'), { newState: 'closed' });
    root.querySelector('app-project-details dialog')!.dispatchEvent(closed);
    expect(document.documentElement.style.overflow).toBe('');
  });
});
