import { Directive, ElementRef, inject, input } from '@angular/core';

/**
 * Inclina el elemento en 3D hacia donde está el mouse y lo endereza al salir.
 * Solo con mouse: en pantallas táctiles o con movimiento reducido no hace nada.
 */
@Directive({
  selector: '[appTilt]',
  host: {
    '(pointermove)': 'onMove($event)',
    '(pointerleave)': 'reset()',
  },
})
export class Tilt {
  /** Grados máximos de giro en cada eje. */
  readonly tiltMax = input(6);

  private readonly element: HTMLElement = inject(ElementRef).nativeElement;
  private frame = 0;
  private enabled?: boolean;

  protected onMove(event: PointerEvent): void {
    if (event.pointerType !== 'mouse' || !this.isEnabled()) return;

    cancelAnimationFrame(this.frame);
    this.frame = requestAnimationFrame(() => {
      const box = this.element.getBoundingClientRect();
      const x = (event.clientX - box.left) / box.width - 0.5;
      const y = (event.clientY - box.top) / box.height - 0.5;
      const max = this.tiltMax();
      this.element.style.transition = 'transform 150ms ease-out';
      this.element.style.transform = `perspective(1100px) rotateX(${(-y * max).toFixed(2)}deg) rotateY(${(x * max).toFixed(2)}deg)`;
    });
  }

  protected reset(): void {
    cancelAnimationFrame(this.frame);
    this.element.style.transition = 'transform 600ms ease-out';
    this.element.style.transform = '';
  }

  private isEnabled(): boolean {
    this.enabled ??=
      window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    return this.enabled;
  }
}
