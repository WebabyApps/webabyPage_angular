// src/app/pages/product-privacy-policy/product-privacy-policy.component.ts
import { Component, inject } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { PolicyService } from '../../privacy/policy.service';
import { map, switchMap } from 'rxjs';

@Component({
  selector: 'app-product-privacy-policy',
  standalone: true,
  imports: [AsyncPipe],
  templateUrl: './product-privacy-policy.component.html',
  styleUrl: './product-privacy-policy.component.scss',
})
export class ProductPrivacyPolicyComponent {
  private route = inject(ActivatedRoute);
  private policy = inject(PolicyService);

  // slug jako observable (działa też przy przejściach między produktami)
  private readonly slug$ = this.route.paramMap.pipe(
    map(pm => (pm.get('slug') ?? '').trim().toLowerCase())
  );

  // HTML z Transloco asynchronicznie (czeka aż i18n się załaduje)
  html$ = this.slug$.pipe(
    switchMap(slug => this.policy.getProductPolicyHtml$(slug))
  );
}
