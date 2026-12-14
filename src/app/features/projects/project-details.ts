import { DOCUMENT } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  computed,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { NgIcon } from '@ng-icons/core';
import { SideProject } from '../../core/models/portfolio.model';
import { TechList } from '../../shared/tech-list';
import { Collaborators } from './collaborators';

/**
 * Diálogo con todo lo de un proyecto. A la izquierda, un visor de pantallas con flechas y
 * miniaturas; a la derecha, la información y una barra fija con el enlace a la app.
 */
@Component({
  selector: 'app-project-details',
  imports: [Collaborators, NgIcon, TechList],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './project-details.html',
})
export class ProjectDetails {
  private readonly document = inject(DOCUMENT);
  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');

  protected readonly project = signal<SideProject | null>(null);
  protected readonly index = signal(0);
  protected readonly screen = computed(() => this.project()?.screens[this.index()]);

  open(project: SideProject): void {
    this.project.set(project);
    this.index.set(0);
    // Mientras el diálogo está abierto, la página de detrás no se desplaza.
    this.document.documentElement.classList.add('overflow-hidden');
    const dialog = this.dialog().nativeElement;
    dialog.showModal();
    dialog.querySelectorAll('[data-scroll]').forEach((element) => (element.scrollTop = 0));
  }

  protected close(): void {
    this.dialog().nativeElement.close();
  }

  /** Se dispara al cerrar por cualquier vía: la X, Escape o un clic en el fondo. */
  protected onClosed(): void {
    this.document.documentElement.classList.remove('overflow-hidden');
  }

  protected show(index: number): void {
    const total = this.project()?.screens.length ?? 0;
    if (total) this.index.set((index + total) % total);
  }

  /** Las flechas del teclado cambian de pantalla. */
  protected onKeydown(event: KeyboardEvent): void {
    const step = ({ ArrowRight: 1, ArrowLeft: -1 } as Record<string, number>)[event.key];
    if (!step) return;
    event.preventDefault();
    this.show(this.index() + step);
  }

  /** Un clic en el fondo oscuro llega con el propio diálogo como destino. */
  protected onDialogClick(event: MouseEvent): void {
    if (event.target === this.dialog().nativeElement) this.close();
  }
}
