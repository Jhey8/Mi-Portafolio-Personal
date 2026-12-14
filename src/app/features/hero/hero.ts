import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { NgIcon } from '@ng-icons/core';
import { PortfolioService } from '../../core/services/portfolio.service';
import { RotatingWords } from './rotating-words';

@Component({
  selector: 'app-hero',
  imports: [NgIcon, NgOptimizedImage, RotatingWords],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './hero.html',
})
export class Hero {
  protected readonly portfolio = inject(PortfolioService);

  /** Lo que oye un lector de pantalla en lugar de las palabras animadas. */
  protected readonly roleSentence = `${this.portfolio.profile.roleStart} ${new Intl.ListFormat(
    'es',
    { type: 'conjunction' },
  ).format(this.portfolio.profile.roleWords)}.`;
}
