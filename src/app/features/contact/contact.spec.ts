import { TestBed } from '@angular/core/testing';
import { provideIcons } from '@ng-icons/core';
import { of } from 'rxjs';
import { ICONS } from '../../core/icons';
import { ContactService } from '../../core/services/contact.service';
import { Contact } from './contact';

describe('Contact', () => {
  const setup = async () => {
    const send = vi.fn(() => of(undefined));
    TestBed.configureTestingModule({
      providers: [provideIcons(ICONS), { provide: ContactService, useValue: { send } }],
    });
    const fixture = TestBed.createComponent(Contact);
    await fixture.whenStable();
    const root: HTMLElement = fixture.nativeElement;
    const buttonWith = (text: string) =>
      [...root.querySelectorAll<HTMLButtonElement>('form button')].find((button) =>
        button.textContent?.includes(text),
      )!;
    const click = async (text: string) => {
      buttonWith(text).click();
      await fixture.whenStable();
    };
    return { fixture, root, send, click };
  };

  it('deja el mensaje escrito al elegir un tema y lo envía por WhatsApp sin pedir datos', async () => {
    const { root, click } = await setup();

    await click('Ver una demo');
    const message = root.querySelector<HTMLTextAreaElement>('textarea')!;
    expect(message.value).toContain('demo del sistema de inventario y ventas');

    await click('Continuar');
    const whatsapp = root.querySelector<HTMLAnchorElement>('a[href*="wa.me"][href*="text="]')!;
    expect(decodeURIComponent(whatsapp.href)).toContain('demo del sistema de inventario');
    expect(root.querySelector('input#name')).toBeNull();
  });

  it('pide nombre y correo solo al elegir correo, y envía con el tema en el asunto', async () => {
    const { fixture, root, send, click } = await setup();

    await click('Un proyecto web');
    await click('Continuar');
    await click('Correo');

    const type = (selector: string, value: string) => {
      const input = root.querySelector<HTMLInputElement>(selector)!;
      input.value = value;
      input.dispatchEvent(new Event('input'));
    };
    type('#name', 'Ana Pérez');
    type('#email', 'ana@example.com');
    root.querySelector('form')!.dispatchEvent(new Event('submit'));
    await fixture.whenStable();

    expect(send).toHaveBeenCalledWith(
      expect.objectContaining({ name: 'Ana Pérez', topic: 'Un proyecto web' }),
    );
    expect(root.textContent).toContain('¡Mensaje enviado!');
  });

  it('no avanza si el mensaje queda demasiado corto', async () => {
    const { root, click } = await setup();

    await click('Otra cosa');
    await click('Continuar');

    expect(root.querySelector('#message-error')).not.toBeNull();
    expect(root.textContent).toContain('Paso 2 de 3');
  });
});
