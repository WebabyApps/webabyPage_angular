import { UiSoundDirective, UiSoundService } from '../ui-sound.service';
import {
  AfterViewInit,
  OnInit,
  inject,
  OnDestroy,
  Component,
  ElementRef,
  Input,
  ViewChild,
  Inject,
  PLATFORM_ID,
} from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { MatDialog, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { ProductDialogComponent } from '../product-dialog/product-dialog.component';
import { TranslocoModule, TranslocoService } from '@jsverse/transloco';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { firstValueFrom, Subscription } from 'rxjs';
import { take } from 'rxjs/operators';
import { AI_PRODUCTS, PRODUCTS, CardProduct } from '../models/producs.data';
import { Location } from '@angular/common';

import { LocalizedRoutingService } from '../../i18n/localized-routing.service';

@Component({
  selector: 'app-products-carousel',
  standalone: true,
  templateUrl: './products-carousel.component.html',
  styleUrls: ['./products-carousel.component.scss'],
  imports: [UiSoundDirective, CommonModule, MatDialogModule, TranslocoModule, RouterLink],
})
export class ProductsCarouselComponent implements AfterViewInit, OnInit, OnDestroy {
  readonly sounds = inject(UiSoundService);

  @ViewChild('track', { static: false }) trackRef!: ElementRef<HTMLDivElement>;

  readonly localized = inject(LocalizedRoutingService);
  readonly hasPage = (product: CardProduct) => AI_PRODUCTS.includes(product);
  products: CardProduct[] = [...PRODUCTS];
  canScroll = false;
  paused = false;
  private onScreen = false;
  private hovered = false;
  private focused = false;
  private autoplay?: ReturnType<typeof setInterval>;
  private observer?: IntersectionObserver;
  private resizeObserver?: ResizeObserver;
  private motion?: MediaQueryList;

  @Input() set productSlugs(value: string[] | null | undefined) {
    const products = PRODUCTS.filter(p => value?.includes(p.slug));
    this.products = products.length ? products : [...PRODUCTS];
  }

  // dialog / url logic
  private dialogRef: MatDialogRef<ProductDialogComponent> | null = null;
  private openingFromUrl = false;
  private isClosing = false;
  private openingNow = false;

  private qpSub?: Subscription;

  constructor(
    private dialog: MatDialog,
    private transloco: TranslocoService,
    private route: ActivatedRoute,
    private router: Router,
    @Inject(PLATFORM_ID) private platformId: Object,
    private location: Location
  ) {}

  // =========================
  // INIT / DESTROY
  // =========================
  async ngOnInit() {

    if (!isPlatformBrowser(this.platformId)) return; // SSR — nie otwieraj dialogów

    // reaguj na ?product=slug
    this.qpSub = this.route.queryParamMap.subscribe(async (pm) => {
      const slug = pm.get('product');

      if (!slug) {
        if (this.dialog.openDialogs.length > 0 || this.dialogRef) {
          this.isClosing = true;
          this.dialog.closeAll();
          await firstValueFrom(this.dialog.afterAllClosed.pipe(take(1)));
          this.dialogRef = null;
        }
        return;
      }

      if (this.isClosing || this.openingNow || this.dialog.openDialogs.length > 0 || this.dialogRef) return;

      const prod = this.products.find((p) => p.slug === slug);
      if (prod && this.hasPage(prod)) {
        await this.router.navigate(this.localized.path('products', prod.slug), { replaceUrl: true });
        return;
      }
      if (prod && !this.openingFromUrl) {
        this.openingFromUrl = true;
        await this.openDialog(prod, /*pushUrl*/ false);
        this.openingFromUrl = false;
      }
    });
  }

  ngAfterViewInit() {
    if (!isPlatformBrowser(this.platformId)) return;
    const track = this.trackRef.nativeElement;
    this.motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    this.onMotionChange();
    this.motion.addEventListener('change', this.onMotionChange);
    this.observer = new IntersectionObserver(([entry]) => {
      this.onScreen = entry.intersectionRatio >= 0.4;
      this.updateAutoplay();
    }, { threshold: 0.4 });
    this.observer.observe(track);
    this.resizeObserver = new ResizeObserver(() => {
      this.canScroll = track.scrollWidth > track.clientWidth + 1;
      this.updateAutoplay();
    });
    this.resizeObserver.observe(track);
  }

  ngOnDestroy() {
    clearInterval(this.autoplay);
    this.qpSub?.unsubscribe();
    this.observer?.disconnect();
    this.resizeObserver?.disconnect();
    this.motion?.removeEventListener('change', this.onMotionChange);
  }

  private onMotionChange = () => {
    this.paused = !!this.motion?.matches;
    this.updateAutoplay();
  };

  setPaused(value: boolean) {
    this.paused = value;
    this.updateAutoplay();
  }

  hover(value: boolean) {
    this.hovered = value;
    this.updateAutoplay();
  }

  focus(value: boolean) {
    this.focused = value;
    this.updateAutoplay();
  }

  private updateAutoplay() {
    clearInterval(this.autoplay);
    if (!this.onScreen || !this.canScroll || this.hovered || this.focused || this.paused) return;
    this.autoplay = setInterval(() => {
      if (!document.hidden && !this.dialogRef) this.move(1);
    }, 6500);
  }

  move(direction: number) {
    const track = this.trackRef.nativeElement;
    const [first, second] = Array.from(track.children) as HTMLElement[];
    if (!second) return;
    const step = second.offsetLeft - first.offsetLeft;
    const max = track.scrollWidth - track.clientWidth;
    const x = track.scrollLeft;
    const left = direction > 0 && x >= max - 1 ? 0
      : direction < 0 && x <= 1 ? max
      : x + direction * step;
    track.scrollTo({ left, behavior: this.motion?.matches ? 'instant' : 'smooth' });
  }

  private async ensureTranslationsReady(scope?: string) {
    await firstValueFrom(this.transloco.selectTranslation(scope));
  }

  private clearProductQueryWithoutNav() {
    const tree = this.router.parseUrl(this.router.url);
    if (!tree.queryParams || !('product' in tree.queryParams)) return;

    const { product, ...rest } = tree.queryParams;
    tree.queryParams = rest;

    const cleaned = this.router
      .serializeUrl(tree)
      .replace(/[?&]$/g, '')
      .replace(/\?&/, '?');

    this.location.replaceState(cleaned);
  }

  async openDialog(p: CardProduct, pushUrl: boolean = true) {
    if (this.openingNow) return;
    this.openingNow = true;

    try {
      const base = `home.products.${p.id}`;

      if (pushUrl) {
        this.router.navigate([], {
          relativeTo: this.route,
          queryParams: { product: p.slug },
          queryParamsHandling: 'merge',
          preserveFragment: true,
          replaceUrl: false,
        });
      }

      if (this.dialog.openDialogs.length > 0) {
        this.isClosing = true;
        this.dialog.closeAll();
        await firstValueFrom(this.dialog.afterAllClosed.pipe(take(1)));
        this.isClosing = false;
        this.dialogRef = null;
      }

      await this.ensureTranslationsReady();

      this.dialogRef = this.dialog.open(ProductDialogComponent, {
        panelClass: ['wb-product-dialog', 'transparent-dialog'],
        width: '720px',
        maxWidth: '96vw',
        maxHeight: '96vh',
        autoFocus: true,
        restoreFocus: false,
        closeOnNavigation: true,
        disableClose: true,
        data: {
          title: this.transloco.translate(`${base}.title`),
          imageUrl: p.img,
          appUrl: p.appUrl,
          slug: p.slug,
          desc: this.transloco.translate(`${base}.desc`),
          deepLink: this.buildDeepLink(p.slug),
        },
      });

      this.dialogRef.afterClosed().subscribe((reason) => {
        this.dialogRef = null;
        this.isClosing = true;

        if (isPlatformBrowser(this.platformId)) {
          (document.activeElement as HTMLElement | null)?.blur?.();
        }

        if (
          reason !== 'details' &&
          !this.router.url.startsWith('/products/') &&
          this.route.snapshot.queryParamMap.has('product')
        ) {
          queueMicrotask(() => this.clearProductQueryWithoutNav());
        }

        queueMicrotask(() => {
          this.isClosing = false;
          this.openingNow = false;
        });
      });
    } catch (error) {
      console.error('openDialog failed:', error);
      this.openingNow = false;
      this.isClosing = false;
    }
  }

  private buildDeepLink(slug: string): string {
    if (isPlatformBrowser(this.platformId)) {
      const url = new URL(window.location.href);
      url.searchParams.set('product', slug);
      return url.toString();
    }
    return this.router
      .createUrlTree([], {
        relativeTo: this.route,
        queryParams: { product: slug },
        queryParamsHandling: 'merge',
      })
      .toString();
  }

}
