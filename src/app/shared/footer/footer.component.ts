import { Component, inject } from '@angular/core';
import { PRIMARY_OUTLET, Router, RouterLink } from '@angular/router';
import { TranslocoModule } from '@jsverse/transloco';
import { LocalizedRoutingService } from '../../i18n/localized-routing.service';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink, TranslocoModule, MatButtonModule],
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.scss'],
})
export class FooterComponent {
  year = new Date().getFullYear();
  private readonly router = inject(Router);
  private readonly localized = inject(LocalizedRoutingService);

  get privacyPath(): string[] {
    const segments = this.router.parseUrl(this.router.url).root.children[PRIMARY_OUTLET]?.segments ?? [];
    const index = segments.findIndex(({ path }) => path === 'products' || path === 'tutorial');
    const slug = index >= 0 && segments[index + 1]?.path;
    return slug
      ? this.localized.path('products', slug, 'privacy-policy')
      : this.localized.path('privacy-policy');
  }
}
