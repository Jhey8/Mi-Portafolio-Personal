import { NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, viewChild } from '@angular/core';
import { NgIcon } from '@ng-icons/core';
import { SideProject } from '../../core/models/portfolio.model';
import { PortfolioService } from '../../core/services/portfolio.service';
import { Reveal, RevealFrom } from '../../shared/reveal';
import { TechList } from '../../shared/tech-list';
import { Tilt } from '../../shared/tilt';
import { Collaborators } from './collaborators';
import { ProjectDetails } from './project-details';

/** "Otros proyectos": portada de tres pantallas y resumen por proyecto; el detalle va en un diálogo. */
@Component({
  selector: 'app-projects',
  imports: [Collaborators, NgIcon, NgOptimizedImage, ProjectDetails, Reveal, TechList, Tilt],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './projects.html',
})
export class Projects {
  protected readonly projects = inject(PortfolioService).sideProjects;
  protected readonly details = viewChild.required(ProjectDetails);

  /**
   * Clases de cada pantalla de la portada. La del centro marca el alto y va delante; las de los
   * lados, más pequeñas y giradas, se apoyan abajo para que se vean enteras.
   */
  protected readonly coverSlots = [
    'absolute bottom-3 left-[4%] w-[31%] -rotate-6',
    'relative z-10 w-[36%]',
    'absolute right-[4%] bottom-3 w-[31%] rotate-6',
  ];

  /** Entrada de cada pantalla al hacer scroll: la central crece y las laterales se abren. */
  protected readonly coverReveal: RevealFrom[] = ['fan-left', 'zoom', 'fan-right'];

  private readonly list = new Intl.ListFormat('es', { type: 'conjunction' });

  protected kindIcon(project: SideProject): string {
    return project.collaborators.length ? 'lucideUsers' : 'lucideUser';
  }

  /** Nombres de pila del equipo en una frase: "Fabricio, Gabriel y Fernando". */
  protected teamNames(project: SideProject): string {
    return this.list.format(project.collaborators.map((person) => person.name.split(' ')[0]));
  }
}
