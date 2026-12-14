import { DestroyRef, Directive, ElementRef, afterNextRender, inject, input } from '@angular/core';

export type RevealFrom = 'up' | 'left' | 'right' | 'zoom' | 'fan-left' | 'fan-right';

const HIDDEN: Record<RevealFrom, string[]> = {
  up: ['opacity-0', 'translate-y-8'],
  left: ['opacity-0', '-translate-x-8'],
  right: ['opacity-0', 'translate-x-8'],
  // Sube y crece: para la pieza principal de una composición.
  zoom: ['opacity-0', 'translate-y-12', 'scale-90'],
  // Sale desde detrás de la pieza central y se abre hacia su lado, enderezada al principio.
  'fan-left': ['opacity-0', 'translate-x-1/2', 'rotate-0!'],
  'fan-right': ['opacity-0', '-translate-x-1/2', 'rotate-0!'],
};

/**
 * Muestra el elemento con una transición cuando entra en pantalla, una sola vez.
 * El HTML prerenderizado sale visible: solo se oculta en el navegador, si está fuera de
 * la vista y la persona no pidió reducir el movimiento.
 */
@Directive({ selector: '[appReveal]' })
export class Reveal {
  readonly from = input<RevealFrom | ''>('', { alias: 'appReveal' });

  constructor() {
    const element: HTMLElement = inject(ElementRef).nativeElement;
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      if (reduced || !('IntersectionObserver' in window)) return;
      if (element.getBoundingClientRect().top < window.innerHeight) return;

      const hidden = HIDDEN[this.from() || 'up'];
      element.classList.add(...hidden);

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (!entry.isIntersecting) return;
          element.classList.add(
            'transition-[opacity,translate,scale,rotate]',
            'duration-700',
            'ease-out',
          );
          element.classList.remove(...hidden);
          observer.disconnect();
        },
        { rootMargin: '0px 0px -10% 0px' },
      );
      observer.observe(element);
      destroyRef.onDestroy(() => observer.disconnect());
    });
  }
}
