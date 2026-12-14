import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { NgIcon } from '@ng-icons/core';
import { Skill } from '../core/models/portfolio.model';

/** Etiquetas de tecnologías de un proyecto, teñidas con el color de cada marca. */
@Component({
  selector: 'app-tech-list',
  imports: [NgIcon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <ul [attr.aria-label]="label()" class="flex flex-wrap gap-2" [class]="align()">
      @for (technology of visible(); track technology.text) {
        <li
          [style.--brand]="technology.color"
          class="flex items-center gap-2 rounded-lg border border-(--brand)/20 bg-(--brand)/8 py-1.5 pr-3 pl-2 text-sm font-medium"
        >
          <span class="grid size-6 place-items-center rounded-md bg-white shadow-sm dark:bg-slate-200">
            <ng-icon
              [name]="technology.icon"
              class="text-(--brand)!"
              size="0.95rem"
              aria-hidden="true"
            />
          </span>
          {{ technology.text }}
        </li>
      }
      @if (hidden() > 0) {
        <li
          class="tip border-line text-muted relative flex cursor-default items-center rounded-lg border bg-surface px-3 py-1.5 text-sm font-medium"
          [attr.data-tip]="hiddenNames()"
        >
          +{{ hidden() }} más<span class="sr-only">: {{ hiddenNames() }}</span>
        </li>
      }
    </ul>
  `,
})
export class TechList {
  readonly technologies = input.required<readonly Skill[]>();
  readonly label = input('Tecnologías');
  /** Clases de alineación de la fila, por ejemplo `justify-center`. */
  readonly align = input('');
  /** Cuántas mostrar como máximo; el resto se resume en una etiqueta "+N". */
  readonly limit = input(Infinity);

  protected readonly visible = computed(() => this.technologies().slice(0, this.limit()));
  protected readonly hidden = computed(() => this.technologies().length - this.visible().length);
  protected readonly hiddenNames = computed(() =>
    this.technologies()
      .slice(this.limit())
      .map((technology) => technology.text)
      .join(', '),
  );
}
