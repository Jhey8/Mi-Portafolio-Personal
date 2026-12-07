import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { NgIcon } from '@ng-icons/core';
import { ContactService } from '../../core/services/contact.service';
import { Reveal } from '../../shared/reveal';
import { PortfolioService } from '../../core/services/portfolio.service';

type Status = 'idle' | 'sending' | 'sent' | 'error';
type Field = 'name' | 'email' | 'message';

/** Exige texto real: los espacios al inicio o al final no cuentan para el mínimo. */
const minText = (length: number) =>
  Validators.pattern(new RegExp(`^\\s*\\S[\\s\\S]{${length - 2},}\\S\\s*$`));

@Component({
  selector: 'app-contact',
  imports: [NgIcon, ReactiveFormsModule, Reveal],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './contact.html',
})
export class Contact {
  private readonly contactService = inject(ContactService);
  protected readonly profile = inject(PortfolioService).profile;
  protected readonly status = signal<Status>('idle');

  /** Vías de contacto directo; `external` abre el enlace en otra pestaña. */
  protected readonly channels = [
    {
      icon: 'lucideMail',
      label: 'Correo',
      value: this.profile.email,
      href: `mailto:${this.profile.email}`,
      external: false,
    },
    {
      icon: 'bootstrapWhatsapp',
      label: 'WhatsApp',
      value: this.profile.phone,
      href: this.profile.whatsappUrl,
      external: true,
    },
    {
      icon: 'bootstrapLinkedin',
      label: 'LinkedIn',
      value: 'Ver perfil',
      href: this.profile.linkedinUrl,
      external: true,
    },
  ];

  protected readonly form = inject(NonNullableFormBuilder).group({
    name: ['', [Validators.required, minText(3)]],
    email: ['', [Validators.required, Validators.email]],
    message: ['', [Validators.required, minText(10)]],
    honeypot: [''],
  });

  protected showError(field: Field): boolean {
    const control = this.form.controls[field];
    return control.invalid && control.touched;
  }

  protected submit(): void {
    if (this.status() === 'sending') return;

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const { honeypot, ...message } = this.form.getRawValue();
    if (honeypot) return;

    this.status.set('sending');
    this.contactService.send(message).subscribe({
      next: () => {
        this.status.set('sent');
        this.form.reset();
      },
      error: () => this.status.set('error'),
    });
  }
}
