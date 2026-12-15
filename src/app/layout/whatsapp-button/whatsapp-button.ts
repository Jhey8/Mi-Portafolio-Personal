import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { NgIcon } from '@ng-icons/core';
import { PortfolioService } from '../../core/services/portfolio.service';
import { ScrollSpyService } from '../../core/services/scroll-spy.service';

@Component({
  selector: 'app-whatsapp-button',
  imports: [NgIcon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <a
      [href]="portfolio.demoUrl"
      target="_blank"
      rel="noopener"
      aria-label="Solicitar demo por WhatsApp"
      data-tip="Pedir una demo por WhatsApp"
      [class.invisible]="hidden()"
      [class.opacity-0]="hidden()"
      [class.translate-y-4]="hidden()"
      [attr.aria-hidden]="hidden() || null"
      [attr.tabindex]="hidden() ? -1 : null"
      class="tip tip-left fixed right-4 bottom-4 z-40 grid size-14 place-items-center rounded-xl bg-[#25d366] text-white shadow-lg shadow-black/25 transition-[opacity,translate,scale,visibility] duration-300 hover:scale-110"
    >
      <ng-icon name="bootstrapWhatsapp" size="1.7rem" aria-hidden="true" />
    </a>
  `,
})
export class WhatsappButton {
  protected readonly portfolio = inject(PortfolioService);
  private readonly active = inject(ScrollSpyService).active;
  protected readonly hidden = computed(() => this.active() === '' || this.active() === 'inicio');
}
