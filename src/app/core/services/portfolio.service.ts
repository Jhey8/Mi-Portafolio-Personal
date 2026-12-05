import { Injectable } from '@angular/core';
import { PROFILE, SKILL_GROUPS, SYSTEM } from '../data/portfolio.data';

/** Única puerta de acceso al contenido; si luego viene de una API, solo cambia este archivo. */
@Injectable({ providedIn: 'root' })
export class PortfolioService {
  readonly profile = PROFILE;
  readonly skillGroups = SKILL_GROUPS;
  readonly system = SYSTEM;
  readonly demoUrl = `${PROFILE.whatsappUrl}?text=${encodeURIComponent(SYSTEM.demoMessage)}`;
}
