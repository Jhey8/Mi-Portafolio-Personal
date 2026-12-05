import { TestBed } from '@angular/core/testing';
import { provideIcons } from '@ng-icons/core';
import { ICONS } from '../../../core/icons';
import { Devices } from './devices';

describe('Devices', () => {
  it('amplía la pantalla elegida', async () => {
    // jsdom no implementa los métodos del diálogo nativo.
    const showModal = vi.fn();
    HTMLDialogElement.prototype.showModal = showModal;
    TestBed.configureTestingModule({ providers: [provideIcons(ICONS)] });
    const fixture = TestBed.createComponent(Devices);
    await fixture.whenStable();
    const root: HTMLElement = fixture.nativeElement;

    root.querySelector<HTMLButtonElement>('[aria-label="Ampliar: Panel en teléfono"]')!.click();
    await fixture.whenStable();

    expect(showModal).toHaveBeenCalled();
    expect(root.querySelector('dialog img')?.getAttribute('src')).toBe('img/sistema-movil.webp');
  });
});
