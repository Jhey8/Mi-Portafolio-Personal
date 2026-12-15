import { NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, viewChild } from '@angular/core';
import { NgIcon } from '@ng-icons/core';
import { Device } from '../../../core/models/portfolio.model';
import { PortfolioService } from '../../../core/services/portfolio.service';
import { ImageZoom } from '../../../shared/image-zoom';
import { Reveal, RevealFrom } from '../../../shared/reveal';
import { Tilt } from '../../../shared/tilt';

/** Composición de laptop, tablet y móvil; cada uno se amplía en un diálogo nativo. */
@Component({
  selector: 'app-devices',
  imports: [ImageZoom, NgIcon, NgOptimizedImage, Reveal, Tilt],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './devices.html',
})
export class Devices {
  protected readonly devices = inject(PortfolioService).system.devices;
  private readonly imageZoom = viewChild.required(ImageZoom);

  protected readonly layout: Record<Device['id'], { classes: string; from: RevealFrom }> = {
    laptop: { classes: 'relative mx-auto block w-[88%]', from: 'zoom' },
    tablet: { classes: 'absolute bottom-0 left-0 z-10 w-[24%] drop-shadow-2xl', from: 'left' },
    movil: { classes: 'absolute right-0 bottom-0 z-10 w-[17%] drop-shadow-2xl', from: 'right' },
  };

  protected zoom(device: Device): void {
    this.imageZoom().open(device);
  }
}
