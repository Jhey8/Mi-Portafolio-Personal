import { NgOptimizedImage } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { NgIcon } from '@ng-icons/core';
import { Device } from '../../../core/models/portfolio.model';
import { PortfolioService } from '../../../core/services/portfolio.service';
import { Reveal, RevealFrom } from '../../../shared/reveal';

/** Composición de laptop, tablet y móvil; cada uno se amplía en un diálogo nativo. */
@Component({
  selector: 'app-devices',
  imports: [NgIcon, NgOptimizedImage, Reveal],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './devices.html',
})
export class Devices {
  protected readonly devices = inject(PortfolioService).system.devices;
  protected readonly zoomed = signal<Device | null>(null);
  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');

  protected readonly layout: Record<Device['id'], { classes: string; from: RevealFrom }> = {
    laptop: { classes: 'relative mx-auto block w-[88%]', from: 'up' },
    tablet: { classes: 'absolute bottom-0 left-0 z-10 w-[24%] drop-shadow-2xl', from: 'left' },
    movil: { classes: 'absolute right-0 bottom-0 z-10 w-[17%] drop-shadow-2xl', from: 'right' },
  };

  protected zoom(device: Device): void {
    this.zoomed.set(device);
    this.dialog().nativeElement.showModal();
  }

  protected close(): void {
    this.dialog().nativeElement.close();
  }

  /** Un clic en el fondo oscuro llega con el propio diálogo como destino. */
  protected onDialogClick(event: MouseEvent): void {
    if (event.target === this.dialog().nativeElement) this.close();
  }
}
