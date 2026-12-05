import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Contact } from './features/contact/contact';
import { Hero } from './features/hero/hero';
import { Stack } from './features/stack/stack';
import { System } from './features/system/system';
import { Footer } from './layout/footer/footer';
import { Header } from './layout/header/header';
import { WhatsappButton } from './layout/whatsapp-button/whatsapp-button';

@Component({
  selector: 'app-root',
  imports: [Header, Hero, System, Stack, Contact, Footer, WhatsappButton],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-header />
    <main class="overflow-x-clip">
      <app-hero />
      <div class="wrap">
        <app-system />
        <app-stack />
        <app-contact />
      </div>
    </main>
    <app-footer />
    <app-whatsapp-button />
  `,
})
export class App {}
