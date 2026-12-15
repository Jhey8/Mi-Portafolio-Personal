import { DOCUMENT } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  Injector,
  afterNextRender,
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
  private readonly injector = inject(Injector);
  /** Lo que tenía el foco antes de abrir, para devolvérselo al cerrar. */
  private opener: HTMLElement | null = null;
  private isOpen = false;
  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');

  protected readonly project = signal<SideProject | null>(null);
  protected readonly index = signal(0);
  protected readonly screen = computed(() => this.project()?.screens[this.index()]);

  /**
   * Arma el contenido antes de abrir (al pasar el mouse o enfocar el proyecto), así el clic
   * solo tiene que mostrarlo y la animación de entrada no da un tirón.
   */
  prepare(project: SideProject): void {
    if (this.project() === project || this.isOpen) return;
    this.project.set(project);
    this.index.set(0);
  }

  open(project: SideProject): void {
    this.prepare(project);
    this.index.set(0);
    // Mientras el diálogo está abierto, la página de detrás no se desplaza. Va como estilo
    // directo y no como clase: cambiar una clase de <html> hace recalcular toda la página.
    this.document.documentElement.style.overflow = 'hidden';
    this.opener = this.document.activeElement as HTMLElement | null;
    const dialog = this.dialog().nativeElement;
    dialog.showPopover();
    this.isOpen = true;
    dialog.querySelectorAll('[data-scroll]').forEach((element) => (element.scrollTop = 0));
    // El contenido puede haberse creado recién: el foco entra cuando ya está en pantalla.
    afterNextRender(() => this.focusable()[0]?.focus({ preventScroll: true }), {
      injector: this.injector,
    });
  }

  protected close(): void {
    this.dialog().nativeElement.hidePopover();
  }

  private focusable(): HTMLElement[] {
    return [...this.dialog().nativeElement.querySelectorAll<HTMLElement>('button, a[href]')].filter(
      (element) => element.offsetParent !== null || element === this.document.activeElement,
    );
  }

  /** Se dispara al abrir y al cerrar por cualquier vía: la X, Escape o un clic fuera. */
  protected onToggle(event: Event): void {
    if ((event as ToggleEvent).newState !== 'closed') return;
    this.isOpen = false;
    this.document.documentElement.style.removeProperty('overflow');
    this.opener?.focus({ preventScroll: true });
    this.opener = null;
  }

  protected show(index: number): void {
    const total = this.project()?.screens.length ?? 0;
    if (total) this.index.set((index + total) % total);
  }

  /** Las flechas cambian de pantalla y Tab da la vuelta sin salir del diálogo. */
  protected onKeydown(event: KeyboardEvent): void {
    if (event.key === 'Tab') {
      this.keepFocusInside(event);
      return;
    }
    const step = ({ ArrowRight: 1, ArrowLeft: -1 } as Record<string, number>)[event.key];
    if (!step) return;
    event.preventDefault();
    this.show(this.index() + step);
  }

  private keepFocusInside(event: KeyboardEvent): void {
    const items = this.focusable();
    if (!items.length) return;
    const first = items[0];
    const last = items[items.length - 1];
    const active = this.document.activeElement;
    if (event.shiftKey && (active === first || !this.dialog().nativeElement.contains(active))) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && active === last) {
      event.preventDefault();
      first.focus();
    }
  }

  /** Un clic en el fondo oscuro llega con el propio diálogo como destino. */
  protected onDialogClick(event: MouseEvent): void {
    if (event.target === this.dialog().nativeElement) this.close();
  }
}
