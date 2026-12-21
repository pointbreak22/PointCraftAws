import { Routes } from '@angular/router';
import { Landing } from './pages/landing/landing';
import { authGuard } from './core/auth/auth.guard';
import { localeGuard } from './core/i18n/locale.guard';

// Public pages, mounted twice below: Russian at the root, English under /en. Landing is eager
// (it's the entry point every visitor hits first); everything else loads on demand.
const publicPages: Routes = [
  { path: '', component: Landing },
  { path: 'services/:slug', loadComponent: () => import('./pages/service-page/service-page').then((m) => m.ServicePage) },
  { path: 'projects/:slug', loadComponent: () => import('./pages/project-page/project-page').then((m) => m.ProjectPage) },
  { path: 'ideas/:slug', loadComponent: () => import('./pages/idea-page/idea-page').then((m) => m.IdeaPage) },
  // Design section: separate from the development pages above, linked to them only by the footer's SectionSwitch.
  { path: 'design', loadComponent: () => import('./pages/design-landing/design-landing').then((m) => m.DesignLanding) },
  { path: 'design/:slug', loadComponent: () => import('./pages/design-service-page/design-service-page').then((m) => m.DesignServicePage) },
  { path: 'prices', loadComponent: () => import('./pages/prices-page/prices-page').then((m) => m.PricesPage) },
  { path: 'blog', loadComponent: () => import('./pages/blog-page/blog-page').then((m) => m.BlogPage) },
  { path: 'blog/:slug', loadComponent: () => import('./pages/blog-post-page/blog-post-page').then((m) => m.BlogPostPage) },
  { path: '**', loadComponent: () => import('./pages/not-found/not-found').then((m) => m.NotFound) },
];

// Romanian (/ro) has the main pages only; the blog and case studies stay ru/en, so those paths
// fall through to NotFound here and the Romanian pages link to the English ones instead.
const romanianPages: Routes = publicPages.filter(
  (route) => !['projects/:slug', 'blog', 'blog/:slug'].includes(route.path ?? ''),
);

export const routes: Routes = [
  { path: 'login', loadComponent: () => import('./pages/login/login').then((m) => m.Login) },
  {
    path: 'dashboard',
    canActivate: [authGuard],
    loadComponent: () => import('./pages/dashboard/dashboard').then((m) => m.Dashboard),
    children: [
      { path: '', redirectTo: 'requests', pathMatch: 'full' },
      { path: 'requests', loadComponent: () => import('./pages/dashboard-requests/dashboard-requests').then((m) => m.DashboardRequests) },
      { path: 'services', loadComponent: () => import('./pages/dashboard-services/dashboard-services').then((m) => m.DashboardServices) },
      { path: 'tech-stack', loadComponent: () => import('./pages/dashboard-tech-stack/dashboard-tech-stack').then((m) => m.DashboardTechStack) },
      { path: 'process', loadComponent: () => import('./pages/dashboard-process/dashboard-process').then((m) => m.DashboardProcess) },
      { path: 'cases', loadComponent: () => import('./pages/dashboard-cases/dashboard-cases').then((m) => m.DashboardCases) },
      { path: 'trust-points', loadComponent: () => import('./pages/dashboard-trust-points/dashboard-trust-points').then((m) => m.DashboardTrustPoints) },
    ],
  },
  { path: 'en', canActivate: [localeGuard('en')], children: publicPages },
  { path: 'ro', canActivate: [localeGuard('ro')], children: romanianPages },
  // Unknown URLs fall through to publicPages' '**' (NotFound, HTTP 404) in the matching locale.
  { path: '', canActivate: [localeGuard('ru')], children: publicPages },
];
