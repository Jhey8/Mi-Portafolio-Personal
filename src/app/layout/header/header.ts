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
import { ThemeService } from '../../core/services/theme.service';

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
  protected readonly progress = this.scrollSpy.progress;
  private readonly theme = inject(ThemeService);
  protected readonly isDark = this.theme.isDark;
  protected readonly open = signal(false);
  protected readonly links = this.portfolio.navLinks;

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

  protected toggleTheme(): void {
    this.theme.toggle();
  }
}
