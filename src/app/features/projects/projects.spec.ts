import { TestBed } from '@angular/core/testing';
import { provideIcons } from '@ng-icons/core';
import { ICONS } from '../../core/icons';
import { Projects } from './projects';

describe('Projects', () => {
  it('abre los detalles del proyecto y amplía una de sus pantallas', async () => {
    // jsdom no implementa los métodos del diálogo nativo.
    const showModal = vi.fn();
    HTMLDialogElement.prototype.showModal = showModal;
    TestBed.configureTestingModule({ providers: [provideIcons(ICONS)] });
    const fixture = TestBed.createComponent(Projects);
    await fixture.whenStable();
    const root: HTMLElement = fixture.nativeElement;

    expect(root.querySelector('article h3')?.textContent).toContain('Gym Tracker');
    expect(root.querySelector('a[href="https://gymtracker.jheybm.online"]')).not.toBeNull();

    const verDetalles = [...root.querySelectorAll<HTMLButtonElement>('article button')].find(
      (button) => button.textContent?.includes('Ver detalles'),
    );
    verDetalles!.click();
    await fixture.whenStable();

    expect(showModal).toHaveBeenCalledTimes(1);
    expect(root.querySelectorAll('[aria-label="Pantallas de Gym Tracker"] li')).toHaveLength(7);

    root.querySelector<HTMLButtonElement>('[aria-label="Ampliar: Logros"]')!.click();
    await fixture.whenStable();

    expect(showModal).toHaveBeenCalledTimes(2);
    expect(root.querySelector('app-image-zoom dialog img')?.getAttribute('src')).toBe(
      'img/gym/logros.webp',
    );
  });
});
