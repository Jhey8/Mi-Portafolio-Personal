import { NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component, ElementRef, signal, viewChild } from '@angular/core';
import { NgIcon } from '@ng-icons/core';
import { SideProject } from '../../core/models/portfolio.model';
import { ImageZoom } from '../../shared/image-zoom';
import { Collaborators } from './collaborators';
import { TechList } from '../../shared/tech-list';

/** Diálogo con todo lo de un proyecto: funciones, tecnologías y todas sus pantallas. */
@Component({
  selector: 'app-project-details',
  imports: [Collaborators, ImageZoom, NgIcon, NgOptimizedImage, TechList],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './project-details.html',
})
export class ProjectDetails {
  protected readonly project = signal<SideProject | null>(null);
  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');
  protected readonly imageZoom = viewChild.required(ImageZoom);

  open(project: SideProject): void {
    this.project.set(project);
    const dialog = this.dialog().nativeElement;
    dialog.showModal();
    dialog.scrollTop = 0;
  }

  protected close(): void {
    this.dialog().nativeElement.close();
  }

  /** Un clic en el fondo oscuro llega con el propio diálogo como destino. */
  protected onDialogClick(event: MouseEvent): void {
    if (event.target === this.dialog().nativeElement) this.close();
  }
}
