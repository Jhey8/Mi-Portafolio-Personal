import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { NgIcon } from '@ng-icons/core';
import { PortfolioService } from '../../core/services/portfolio.service';

@Component({
  selector: 'app-footer',
  imports: [NgIcon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './footer.html',
})
export class Footer {
  protected readonly portfolio = inject(PortfolioService);
  protected readonly year = new Date().getFullYear();

  private readonly profile = this.portfolio.profile;
  protected readonly socials = [
    { icon: 'bootstrapGithub', label: 'GitHub', href: this.profile.githubUrl, external: true },
    {
      icon: 'bootstrapLinkedin',
      label: 'LinkedIn',
      href: this.profile.linkedinUrl,
      external: true,
    },
    {
      icon: 'bootstrapInstagram',
      label: 'Instagram',
      href: this.profile.instagramUrl,
      external: true,
    },
    {
      icon: 'bootstrapWhatsapp',
      label: 'WhatsApp',
      href: this.profile.whatsappUrl,
      external: true,
    },
    { icon: 'lucideMail', label: 'Correo', href: `mailto:${this.profile.email}`, external: false },
  ];
}
