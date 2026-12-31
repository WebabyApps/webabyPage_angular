import { InjectionToken } from '@angular/core';
import { AI_PRODUCTS, PRODUCT_SLUGS } from '../shared/models/producs.data';

export type HomepageHeroVariant = 'classic' | 'apps';

export type HomepageSettings = {
  readOnly?: boolean;
  showBlog: boolean;
  showIntro: boolean;
  heroVariant: HomepageHeroVariant;
  carouselProductSlugs: string[];
  appsCarouselProductSlugs: string[];
};

const aiSlugs = AI_PRODUCTS.map((product) => product.slug);

export const DEFAULT_HOMEPAGE_SETTINGS: HomepageSettings = {
  showBlog: true,
  showIntro: false,
  heroVariant: 'classic',
  carouselProductSlugs: PRODUCT_SLUGS.filter((slug) => !aiSlugs.includes(slug)),
  appsCarouselProductSlugs: [...PRODUCT_SLUGS],
};

export const INITIAL_HOMEPAGE_HOST = new InjectionToken<string>('INITIAL_HOMEPAGE_HOST');

export const INITIAL_HOMEPAGE_SETTINGS = new InjectionToken<HomepageSettings>(
  'INITIAL_HOMEPAGE_SETTINGS',
);

function normalizeSlugs(value: unknown, fallback: string[]): string[] {
  const slugs = Array.isArray(value)
    ? value.filter((slug): slug is string => typeof slug === 'string' && PRODUCT_SLUGS.includes(slug))
    : [];
  return [...new Set(slugs.length ? slugs : fallback)];
}

export function normalizeHomepageSettings(value: Partial<HomepageSettings> | null | undefined): HomepageSettings {
  const carouselProductSlugs = normalizeSlugs(value?.carouselProductSlugs, DEFAULT_HOMEPAGE_SETTINGS.carouselProductSlugs);
  return {
    ...(value?.readOnly ? { readOnly: true } : {}),
    showBlog: typeof value?.showBlog === 'boolean' ? value.showBlog : DEFAULT_HOMEPAGE_SETTINGS.showBlog,
    showIntro: typeof value?.showIntro === 'boolean' ? value.showIntro : DEFAULT_HOMEPAGE_SETTINGS.showIntro,
    heroVariant: value?.heroVariant === 'apps' || value?.heroVariant === 'classic'
      ? value.heroVariant
      : DEFAULT_HOMEPAGE_SETTINGS.heroVariant,
    carouselProductSlugs,
    // Older responses contain a single selection shared by both sites.
    appsCarouselProductSlugs: normalizeSlugs(value?.appsCarouselProductSlugs, [...aiSlugs, ...carouselProductSlugs]),
  };
}
