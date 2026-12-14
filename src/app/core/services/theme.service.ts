import { DOCUMENT } from '@angular/common';
import { Injectable, inject, signal } from '@angular/core';

/** Clave en localStorage; el script de index.html la lee antes de pintar para no parpadear. */
export const THEME_KEY = 'tema';

/** Tema claro u oscuro. La primera vez sigue la preferencia del sistema. */
@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly root = inject(DOCUMENT).documentElement;
  private readonly dark = signal(this.root.classList.contains('dark'));
  readonly isDark = this.dark.asReadonly();

  toggle(): void {
    const dark = !this.dark();
    this.dark.set(dark);
    this.root.classList.toggle('dark', dark);
    try {
      localStorage.setItem(THEME_KEY, dark ? 'oscuro' : 'claro');
    } catch {
      // Sin almacenamiento (modo privado estricto): el cambio vale solo para esta visita.
    }
  }
}
