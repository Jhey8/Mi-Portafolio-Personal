import { Injectable } from '@angular/core';
import {
  CONTACT_TOPICS,
  NAV_LINKS,
  PROFILE,
  SIDE_PROJECTS,
  SKILL_GROUPS,
  SYSTEM,
} from '../data/portfolio.data';

/** Única puerta de acceso al contenido; si luego viene de una API, solo cambia este archivo. */
@Injectable({ providedIn: 'root' })
export class PortfolioService {
  readonly navLinks = NAV_LINKS;
  readonly profile = PROFILE;
  readonly skillGroups = SKILL_GROUPS;
  readonly system = SYSTEM;
  readonly sideProjects = SIDE_PROJECTS;
  readonly contactTopics = CONTACT_TOPICS;
  readonly demoUrl = `${PROFILE.whatsappUrl}?text=${encodeURIComponent(SYSTEM.demoMessage)}`;
}
