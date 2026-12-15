import { TestBed } from '@angular/core/testing';
import { provideIcons } from '@ng-icons/core';
import { ICONS } from '../../core/icons';
import { Collaborator } from '../../core/models/portfolio.model';
import { Collaborators } from './collaborators';

const PEOPLE: Collaborator[] = [
  {
    name: 'Ana Torres',
    links: [
      { type: 'github', url: 'https://github.com/ana' },
      { type: 'linkedin', url: 'https://linkedin.com/in/ana' },
    ],
  },
  { name: 'Luis Rojas', photo: 'img/colaboradores/luis.webp', links: [] },
];

describe('Collaborators', () => {
  it('muestra iniciales o foto y abre la burbuja con los enlaces al tocar', async () => {
    TestBed.configureTestingModule({ providers: [provideIcons(ICONS)] });
    const fixture = TestBed.createComponent(Collaborators);
    fixture.componentRef.setInput('people', PEOPLE);
    fixture.componentRef.setInput('project', 'Gym Tracker');
    await fixture.whenStable();
    const root: HTMLElement = fixture.nativeElement;

    const [ana, luis] = root.querySelectorAll<HTMLButtonElement>('button');
    expect(ana.textContent?.trim()).toBe('AT');
    expect(luis.querySelector('img')?.getAttribute('src')).toBe('img/colaboradores/luis.webp');
    expect(root.querySelector('[aria-label="GitHub de Ana Torres"]')?.getAttribute('href')).toBe(
      'https://github.com/ana',
    );

    ana.click();
    await fixture.whenStable();
    expect(ana.getAttribute('aria-expanded')).toBe('true');

    document.body.click();
    await fixture.whenStable();
    expect(ana.getAttribute('aria-expanded')).toBe('false');
  });
});
