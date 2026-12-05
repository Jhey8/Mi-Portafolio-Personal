import { DOCUMENT } from '@angular/common';
import { Injectable, inject, signal } from '@angular/core';

/** Indica qué sección está leyendo la persona. */
@Injectable({ providedIn: 'root' })
export class ScrollSpyService {
  private readonly document = inject(DOCUMENT);
  private readonly current = signal('');
  readonly active = this.current.asReadonly();

  /** Empieza a observar y devuelve la función que detiene la observación. */
  watch(ids: readonly string[]): () => void {
    const view = this.document.defaultView;
    if (!view) return () => undefined;

    const update = () => {
      const page = this.document.documentElement;
      const atBottom = view.scrollY > 0 && view.innerHeight + view.scrollY >= page.scrollHeight - 2;
      const passed = ids.filter((id) => {
        const section = this.document.getElementById(id);
        return section !== null && section.getBoundingClientRect().top <= view.innerHeight * 0.4;
      });
      // La última sección puede no llegar a media pantalla: al tocar el fondo, es la activa.
      this.current.set((atBottom ? ids.at(-1) : passed.at(-1)) ?? ids[0] ?? '');
    };

    view.addEventListener('scroll', update, { passive: true });
    view.addEventListener('resize', update, { passive: true });
    update();

    return () => {
      view.removeEventListener('scroll', update);
      view.removeEventListener('resize', update);
    };
  }
}
