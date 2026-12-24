import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
  { path: 'dashboard', loadChildren: () => import('./features/dashboard/dashboard.routes').then((module) => module.DASHBOARD_ROUTES) },
  { path: 'auth', loadChildren: () => import('./features/auth/auth.routes').then((module) => module.AUTH_ROUTES) },
  { path: 'dogs', loadChildren: () => import('./features/dogs/dogs.routes').then((module) => module.DOGS_ROUTES) },
  { path: 'applicants', loadChildren: () => import('./features/applicants/applicants.routes').then((module) => module.APPLICANTS_ROUTES) },
  { path: 'matching', loadChildren: () => import('./features/matching/matching.routes').then((module) => module.MATCHING_ROUTES) },
  { path: '404', loadComponent: () => import('./shared/components/not-found.page').then((module) => module.NotFoundPage) },
  { path: '**', redirectTo: '404' },
];
