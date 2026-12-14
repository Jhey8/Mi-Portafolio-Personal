import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  Injector,
  afterNextRender,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { NgIcon } from '@ng-icons/core';
import { ContactTopic } from '../../core/models/portfolio.model';
import { ContactService } from '../../core/services/contact.service';
import { PortfolioService } from '../../core/services/portfolio.service';
import { Reveal } from '../../shared/reveal';

type Status = 'idle' | 'sending' | 'sent' | 'error';
type Field = 'name' | 'email' | 'message';
type Step = 1 | 2 | 3;

/** Exige texto real: los espacios al inicio o al final no cuentan para el mínimo. */
const minText = (length: number) =>
  Validators.pattern(new RegExp(`^\\s*\\S[\\s\\S]{${length - 2},}\\S\\s*$`));

/**
 * Contacto en tres pasos cortos para que escribir cueste poco: elegir un tema (el mensaje
 * queda escrito), revisarlo y elegir cómo recibir la respuesta. Por WhatsApp no hay que
 * llenar nada; por correo solo se piden el nombre y el correo.
 */
@Component({
  selector: 'app-contact',
  imports: [NgIcon, ReactiveFormsModule, Reveal],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './contact.html',
})
export class Contact {
  private readonly contactService = inject(ContactService);
  private readonly injector = inject(Injector);
  private readonly portfolio = inject(PortfolioService);
  protected readonly profile = this.portfolio.profile;
  protected readonly topics = this.portfolio.contactTopics;

  protected readonly step = signal<Step>(1);
  protected readonly topic = signal<ContactTopic | null>(null);
  protected readonly channel = signal<'whatsapp' | 'email' | null>(null);
  protected readonly status = signal<Status>('idle');
  private readonly stepTitle = viewChild<ElementRef<HTMLElement>>('stepTitle');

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

  protected chooseTopic(topic: ContactTopic): void {
    this.topic.set(topic);
    this.form.controls.message.setValue(topic.starter);
    this.form.controls.message.markAsUntouched();
    this.goTo(2);
  }

  protected continueToChannel(): void {
    const message = this.form.controls.message;
    if (message.invalid) {
      message.markAsTouched();
      return;
    }
    this.goTo(3);
  }

  protected goTo(step: Step): void {
    this.step.set(step);
    if (step < 3) this.channel.set(null);
    // Lleva el foco al título del paso nuevo para que el teclado y los lectores lo sigan.
    afterNextRender(() => this.stepTitle()?.nativeElement.focus({ preventScroll: true }), {
      injector: this.injector,
    });
  }

  /** Enlace a WhatsApp con el mensaje escrito en el paso 2. */
  protected whatsappHref(): string {
    return `${this.profile.whatsappUrl}?text=${encodeURIComponent(this.form.controls.message.value.trim())}`;
  }

  protected submit(): void {
    if (this.status() === 'sending' || this.channel() !== 'email') return;

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const { honeypot, ...message } = this.form.getRawValue();
    if (honeypot) return;

    this.status.set('sending');
    this.contactService.send({ ...message, topic: this.topic()?.title }).subscribe({
      next: () => this.status.set('sent'),
      error: () => this.status.set('error'),
    });
  }

  /** Vuelve al primer paso después de un envío, con el formulario limpio. */
  protected restart(): void {
    this.form.reset();
    this.topic.set(null);
    this.status.set('idle');
    this.goTo(1);
  }
}
