import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { NgIcon } from '@ng-icons/core';
import { Reveal } from '../../shared/reveal';
import { PortfolioService } from '../../core/services/portfolio.service';

@Component({
  selector: 'app-stack',
  imports: [NgIcon, Reveal],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './stack.html',
})
export class Stack {
  protected readonly portfolio = inject(PortfolioService);
}
