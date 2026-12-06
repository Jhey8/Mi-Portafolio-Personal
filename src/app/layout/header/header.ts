import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  afterNextRender,
  inject,
  signal,
} from '@angular/core';
import { NgIcon } from '@ng-icons/core';
import { PortfolioService } from '../../core/services/portfolio.service';
import { ScrollSpyService } from '../../core/services/scroll-spy.service';

@Component({
  selector: 'app-header',
  imports: [NgIcon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './header.html',
  host: { '(document:keydown.escape)': 'close()' },
})
export class Header {
  protected readonly portfolio = inject(PortfolioService);
  private readonly scrollSpy = inject(ScrollSpyService);
  protected readonly active = this.scrollSpy.active;
  protected readonly open = signal(false);
  protected readonly links = [
    { id: 'inicio', label: 'Sobre mí', icon: 'lucideUser' },
    { id: 'proyectos', label: 'Proyectos', icon: 'lucideBoxes' },
    { id: 'tecnologias', label: 'Tecnologías', icon: 'lucideCpu' },
    { id: 'contacto', label: 'Contacto', icon: 'lucideMail' },
  ];

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() =>
      destroyRef.onDestroy(this.scrollSpy.watch(this.links.map((link) => link.id))),
    );
  }

  protected toggle(): void {
    this.open.update((open) => !open);
  }

  protected close(): void {
    this.open.set(false);
  }
}
