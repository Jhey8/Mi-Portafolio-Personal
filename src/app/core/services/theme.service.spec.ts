import { TestBed } from '@angular/core/testing';
import { THEME_KEY, ThemeService } from './theme.service';

describe('ThemeService', () => {
  afterEach(() => {
    document.documentElement.classList.remove('dark');
    localStorage.removeItem(THEME_KEY);
  });

  it('parte del tema que ya tiene la página y lo alterna guardando la elección', () => {
    document.documentElement.classList.add('dark');
    const theme = TestBed.inject(ThemeService);
    expect(theme.isDark()).toBe(true);

    theme.toggle();
    expect(theme.isDark()).toBe(false);
    expect(document.documentElement.classList).not.toContain('dark');
    expect(localStorage.getItem(THEME_KEY)).toBe('claro');

    theme.toggle();
    expect(document.documentElement.classList).toContain('dark');
    expect(localStorage.getItem(THEME_KEY)).toBe('oscuro');
  });
});
