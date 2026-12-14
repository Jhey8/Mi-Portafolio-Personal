import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  inject,
  input,
  signal,
  viewChildren,
} from '@angular/core';

/**
 * Palabras que se turnan en el mismo sitio: la actual sale hacia arriba y la siguiente entra
 * desde abajo. El ancho se ajusta a cada palabra para que la frase siga centrada.
 * Es solo visual (aria-hidden): quien lo usa debe dar el texto completo para lectores de pantalla.
 */
@Component({
  selector: 'app-rotating-words',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true', class: 'inline-block align-bottom' },
  template: `
    <span
      class="-mb-[0.15em] inline-grid overflow-hidden pb-[0.15em] align-bottom transition-[width] duration-500 ease-out"
      [style.width.px]="width()"
    >
      @for (word of words(); track word; let i = $index) {
        <span
          #word
          class="justify-self-start whitespace-nowrap transition-[translate,opacity] duration-500 ease-out [grid-area:1/1]"
          [class.opacity-0]="i !== index()"
          [class.translate-y-full]="i !== index() && i !== previous()"
          [class.-translate-y-full]="i === previous()"
        >
          {{ word }}
        </span>
      }
    </span>
  `,
})
export class RotatingWords {
  readonly words = input.required<readonly string[]>();
  /** Milisegundos que se muestra cada palabra. */
  readonly interval = input(2800);

  protected readonly index = signal(0);
  protected readonly previous = signal<number | null>(null);
  protected readonly width = signal<number | null>(null);
  private readonly elements = viewChildren<ElementRef<HTMLElement>>('word');

  constructor() {
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      this.measure();
      // La fuente web puede llegar después y cambiar el ancho de la palabra.
      document.fonts?.ready.then(() => this.measure());
      const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      if (reduced || this.words().length < 2) return;

      const timer = window.setInterval(() => {
        this.previous.set(this.index());
        this.index.update((index) => (index + 1) % this.words().length);
        this.measure();
      }, this.interval());
      destroyRef.onDestroy(() => window.clearInterval(timer));
    });
  }

  private measure(): void {
    const element = this.elements()[this.index()]?.nativeElement;
    if (element) this.width.set(element.offsetWidth);
  }
}
