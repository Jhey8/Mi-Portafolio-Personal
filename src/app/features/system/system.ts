import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  inject,
  signal,
  viewChildren,
} from '@angular/core';
import { NgIcon } from '@ng-icons/core';
import { Reveal } from '../../shared/reveal';
import { TechList } from '../../shared/tech-list';
import { Devices } from './devices/devices';
import { PortfolioService } from '../../core/services/portfolio.service';

@Component({
  selector: 'app-system',
  imports: [Devices, NgIcon, Reveal, TechList],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './system.html',
})
export class System {
  protected readonly portfolio = inject(PortfolioService);
  protected readonly system = this.portfolio.system;
  protected readonly selected = signal(0);
  /** Si se ven los módulos: en pantallas grandes, al lado derecho de las capturas. */
  protected readonly open = signal(false);
  private readonly tabs = viewChildren<ElementRef<HTMLButtonElement>>('tab');

  protected toggle(): void {
    this.open.update((open) => !open);
  }

  /** Navegación por teclado del patrón de pestañas: flechas, Inicio y Fin. */
  protected onKeydown(event: KeyboardEvent): void {
    const total = this.system.modules.length;
    const targets: Record<string, number> = {
      ArrowRight: (this.selected() + 1) % total,
      ArrowLeft: (this.selected() - 1 + total) % total,
      Home: 0,
      End: total - 1,
    };
    const next = targets[event.key];
    if (next === undefined) return;

    event.preventDefault();
    this.selected.set(next);
    this.tabs()[next]?.nativeElement.focus();
  }
}
