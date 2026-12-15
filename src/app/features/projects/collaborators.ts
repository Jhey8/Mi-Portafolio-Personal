import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  inject,
  input,
  signal,
} from '@angular/core';
import { NgIcon } from '@ng-icons/core';
import { Collaborator, PersonLink } from '../../core/models/portfolio.model';

const LINK_INFO: Record<PersonLink['type'], { icon: string; label: string }> = {
  github: { icon: 'bootstrapGithub', label: 'GitHub' },
  linkedin: { icon: 'bootstrapLinkedin', label: 'LinkedIn' },
  web: { icon: 'lucideGlobe', label: 'Sitio web' },
  instagram: { icon: 'bootstrapInstagram', label: 'Instagram' },
};

/** Fondos de los círculos, en orden; se repiten si hay más personas. */
const AVATAR_COLORS = ['#c7d2fe', '#bae6fd', '#fecaca', '#fde68a', '#bbf7d0'];

/**
 * Fotos superpuestas de quienes participaron. Al pasar el mouse o enfocar una foto aparece
 * su nombre con sus enlaces; en pantallas táctiles se abre y se cierra tocándola.
 */
@Component({
  selector: 'app-collaborators',
  imports: [NgIcon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '(document:click)': 'onDocumentClick($event)',
    '(document:keydown.escape)': 'opened.set(null)',
  },
  template: `
    @if (layout() === 'list') {
      <ul
        class="divide-line border-line divide-y rounded-2xl border"
        [attr.aria-label]="'Equipo de ' + project()"
      >
        @for (person of people(); track person.name; let i = $index) {
          <li class="flex flex-wrap items-center gap-x-3 gap-y-1 p-3">
            <span
              class="grid size-11 shrink-0 place-items-center overflow-hidden rounded-full text-sm font-semibold text-night"
              [style.background-color]="color(i)"
              aria-hidden="true"
            >
              @if (person.photo) {
                <img
                  [src]="person.photo"
                  alt=""
                  width="44"
                  height="44"
                  loading="lazy"
                  class="size-full object-cover"
                />
              } @else {
                {{ initials(person.name) }}
              }
            </span>
            <span class="min-w-0 flex-1">
              <span class="block font-medium">{{ person.name }}</span>
              @if (person.role) {
                <span class="text-muted block text-sm">{{ person.role }}</span>
              }
            </span>
            <span class="flex basis-full gap-1 pl-12 sm:basis-auto sm:pl-0">
              @for (link of person.links; track link.url) {
                <a
                  class="tip text-muted hover:text-ink relative grid size-9 place-items-center rounded-lg transition-colors hover:bg-ink/5"
                  [href]="link.url"
                  target="_blank"
                  rel="noopener"
                  [attr.aria-label]="linkInfo[link.type].label + ' de ' + person.name"
                  [attr.data-tip]="linkInfo[link.type].label"
                >
                  <ng-icon [name]="linkInfo[link.type].icon" size="1.05rem" aria-hidden="true" />
                </a>
              }
            </span>
          </li>
        }
      </ul>
    } @else {
      <ul class="flex justify-center" [attr.aria-label]="'Colaboradores de ' + project()">
        @for (person of people(); track person.name; let i = $index) {
          <li
            class="group/person relative -ml-3 first:ml-0 focus-within:z-20 hover:z-20"
            [class.z-20]="opened() === i"
          >
            <button
              type="button"
              class="ring-paper grid size-12 cursor-pointer place-items-center overflow-hidden rounded-full font-semibold text-night ring-4 transition-transform duration-300 group-focus-within/person:-translate-y-1 group-hover/person:-translate-y-1"
              [style.background-color]="color(i)"
              [attr.aria-expanded]="opened() === i"
              [attr.aria-label]="person.name"
              (click)="toggle(i)"
            >
              @if (person.photo) {
                <img
                  [src]="person.photo"
                  alt=""
                  width="48"
                  height="48"
                  loading="lazy"
                  class="size-full object-cover"
                />
              } @else {
                {{ initials(person.name) }}
              }
            </button>

            <!-- El pb-3 hace de puente: el mouse puede bajar de la foto a la burbuja sin cerrarla. -->
            <div
              class="invisible absolute bottom-full left-1/2 -translate-x-1/2 pb-3 opacity-0 transition-[opacity,visibility] duration-200 group-focus-within/person:visible group-focus-within/person:opacity-100 group-hover/person:visible group-hover/person:opacity-100"
              [class.visible]="opened() === i"
              [class.opacity-100]="opened() === i"
            >
              <div
                class="bg-night on-night rounded-xl px-3 py-2 text-center whitespace-nowrap text-white shadow-lg"
              >
                <p class="text-sm font-semibold">{{ person.name }}</p>
                @if (person.role) {
                  <p class="text-xs text-slate-300">{{ person.role }}</p>
                }
                @if (person.links.length) {
                  <ul class="mt-1 flex justify-center gap-1">
                    @for (link of person.links; track link.url) {
                      <li>
                        <a
                          class="tip tip-bottom relative grid size-8 place-items-center rounded-md transition-colors [--tip-bg:var(--color-white)] [--tip-fg:var(--color-night)] hover:bg-white/15"
                          [href]="link.url"
                          target="_blank"
                          rel="noopener"
                          [attr.aria-label]="linkInfo[link.type].label + ' de ' + person.name"
                          [attr.data-tip]="linkInfo[link.type].label"
                        >
                          <ng-icon
                            [name]="linkInfo[link.type].icon"
                            size="1rem"
                            aria-hidden="true"
                          />
                        </a>
                      </li>
                    }
                  </ul>
                }
              </div>
            </div>
          </li>
        }
      </ul>
    }
  `,
})
export class Collaborators {
  readonly people = input.required<readonly Collaborator[]>();
  /** Nombre del proyecto, para la etiqueta accesible de la lista. */
  readonly project = input('');
  /** 'stack': fotos superpuestas con burbuja; 'list': filas con nombre y enlaces a la vista. */
  readonly layout = input<'stack' | 'list'>('stack');

  protected readonly opened = signal<number | null>(null);
  protected readonly linkInfo = LINK_INFO;
  private readonly host: HTMLElement = inject(ElementRef).nativeElement;

  protected color(index: number): string {
    return AVATAR_COLORS[index % AVATAR_COLORS.length];
  }

  protected initials(name: string): string {
    return name
      .split(/\s+/)
      .slice(0, 2)
      .map((word) => word[0]?.toUpperCase() ?? '')
      .join('');
  }

  protected toggle(index: number): void {
    this.opened.update((current) => (current === index ? null : index));
  }

  /** Un toque fuera de las fotos cierra la burbuja abierta. */
  protected onDocumentClick(event: MouseEvent): void {
    if (!this.host.contains(event.target as Node)) this.opened.set(null);
  }
}
