import { ChangeDetectionStrategy, Component, ElementRef, signal, viewChild } from '@angular/core';
import { NgIcon } from '@ng-icons/core';
import { ZoomImage } from '../core/models/portfolio.model';

/** Diálogo nativo que muestra una imagen en grande; se cierra con Escape, la X o el fondo. */
@Component({
  selector: 'app-image-zoom',
  imports: [NgIcon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <dialog
      #dialog
      class="m-auto max-h-[92svh] w-[min(94vw,72rem)] bg-transparent backdrop:bg-slate-950/85"
      [attr.aria-label]="image()?.label"
      (click)="onDialogClick($event)"
    >
      <div class="pointer-events-none flex flex-col items-center gap-3">
        <button
          type="button"
          class="bg-night pointer-events-auto grid size-11 cursor-pointer place-items-center self-end rounded-full border border-white/30 text-white"
          aria-label="Cerrar"
          (click)="close()"
        >
          <ng-icon name="lucideX" size="1.3rem" aria-hidden="true" />
        </button>
        @if (image(); as image) {
          <img
            [src]="image.src"
            [alt]="image.label"
            class="pointer-events-auto max-h-[78svh] w-auto max-w-full"
          />
        }
      </div>
    </dialog>
  `,
})
export class ImageZoom {
  protected readonly image = signal<ZoomImage | null>(null);
  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');

  open(image: ZoomImage): void {
    this.image.set(image);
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
