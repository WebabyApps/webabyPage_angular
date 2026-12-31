// src/app/app.routes.module.ts
import { CanMatchFn, Routes, UrlSegment } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { AboutComponent } from './shared/about/about.component';
import { ContactComponent } from './shared/contact/contact.component';
import { TutorialPageComponent } from './pages/tutorial-page/tutorial-page.component';
import { PrivacyPolicyEnComponent } from './pages/privacy-policy-en/privacy-policy-en.component';
import { ProductPrivacyPolicyComponent } from './pages/product-privacy-policy/product-privacy-policy.component';
import { BlogListComponent } from './pages/blog/blog-list.component';
import { BlogDetailComponent } from './pages/blog/blog-detail.component';
import { EventsListComponent } from './pages/events/events-list.component';
import { EventDetailComponent } from './pages/events/event-detail.component';
import { ProfileComponent } from './pages/profile/profile.component';
import { inject } from '@angular/core';
import { TranslocoService } from '@jsverse/transloco';
import { AI_PRODUCTS } from './shared/models/producs.data';

const supportedLangs = ['en', 'pl', 'de'] as const;
type SupportedLang = typeof supportedLangs[number];

const normalizeLang = (value: string | undefined | null): SupportedLang | null => {
  const normalized = String(value ?? '').toLowerCase().split('-')[0];
  return supportedLangs.includes(normalized as SupportedLang) ? normalized as SupportedLang : null;
};

const setRouteLang = (lang: SupportedLang) => {
  const t = inject(TranslocoService);
  if (t.getActiveLang() !== lang) t.setActiveLang(lang);
  return t.load(lang);
};

const langCanMatch: CanMatchFn = (_route, segments: UrlSegment[]) => {
  const lang = normalizeLang(segments[0]?.path);
  if (!lang) return false;
  setRouteLang(lang);
  return true;
};

const i18nResolver = () => {
  const t = inject(TranslocoService);
  const lang = normalizeLang(t.getActiveLang()) ?? 'en';
  return t.load(lang);
};

const localizedRoutes: Routes = [
  { path: '', component: HomeComponent, pathMatch: 'full' },
  { path: 'about', component: AboutComponent },
  { path: 'contact', component: ContactComponent },
  { path: 'blog', component: BlogListComponent },
  { path: 'blog/:slug', component: BlogDetailComponent },
  { path: 'events', component: EventsListComponent },
  { path: 'events/:slug', component: EventDetailComponent },
  { path: 'login', component: ProfileComponent },
  { path: 'admin', component: ProfileComponent },
  { path: 'profile', redirectTo: 'login', pathMatch: 'full' },

  { path: 'privacy-policy', component: PrivacyPolicyEnComponent, resolve: { i18n: i18nResolver } },
  { path: 'products/:slug/privacy-policy', component: ProductPrivacyPolicyComponent, resolve: { i18n: i18nResolver } },
  ...AI_PRODUCTS.map(product => ({
    path: 'products/' + product.slug,
    data: { product },
    resolve: { i18n: i18nResolver },
    loadComponent: () => import('./pages/ai-product/ai-product.component').then(m => m.AiProductComponent),
  })),
  // --- Per-tutorial lazy "modules" (specific slugs first) ---
  { path: 'products/basketball-shots',
    loadChildren: () => import('./tutorials/basketball-shots/tutorial.route') },
  { path: 'products/system-of-equations',
    loadChildren: () => import('./tutorials/system-of-equations/tutorial.route') },
  { path: 'products/abecadlowo',
    loadChildren: () => import('./tutorials/abecadlowo/tutorial.route') },  
  { path: 'products/bibble-echo',
    loadChildren: () => import('./tutorials/bibble-echo/tutorial.route') }, 
  { path: 'products/lucky-draw',
    loadChildren: () => import('./tutorials/lucky-draw/tutorial.route') }, 
  { path: 'products/abc-land',
    loadChildren: () => import('./tutorials/abc-land/tutorial.route') },
    { path: 'products/bubble-world',
      loadChildren: () => import('./tutorials/bubble-world/tutorial.route') },
    { path: 'products/music-colours',
      loadChildren: () => import('./tutorials/music-colours/tutorial.route') },
    { path: 'products/free-ride',
      loadChildren: () => import('./tutorials/free-ride/tutorial.route') },
    { path: 'products/planetlingua',
      loadChildren: () => import('./tutorials/planetlingua/tutorial.route') },
    { path: 'products/docuflow',
      loadChildren: () => import('./tutorials/docuflow/tutorial.route') },
    
  // --- Fallbacks (match AFTER specific routes) ---
  { path: 'products/:slug', component: TutorialPageComponent },  // generic
  { path: 'tutorial/:slug', component: TutorialPageComponent },  // optional alias
];

export const routes: Routes = [
  { path: '', component: HomeComponent, pathMatch: 'full' },
  ...localizedRoutes.filter((route) => route.path !== ''),
  {
    path: ':lang',
    canMatch: [langCanMatch],
    children: localizedRoutes,
  },

  { path: '**', redirectTo: '' },
];
