import { UiSoundDirective } from '../../shared/ui-sound.service';
import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { TranslocoModule } from '@jsverse/transloco';
import { LocalizedRoutingService } from '../../i18n/localized-routing.service';
import { CardProduct } from '../../shared/models/producs.data';
import { MiologopedaVideoComponent } from '../../shared/miologopeda-video/miologopeda-video.component';

@Component({
  standalone: true,
  imports: [UiSoundDirective, RouterLink, TranslocoModule, MiologopedaVideoComponent],
  templateUrl: './ai-product.component.html',
  styleUrl: './ai-product.component.scss',
})
export class AiProductComponent {
  readonly localized = inject(LocalizedRoutingService);
  readonly product: CardProduct = inject(ActivatedRoute).snapshot.data['product'];
  readonly key = 'home.products.' + this.product.id;
}
