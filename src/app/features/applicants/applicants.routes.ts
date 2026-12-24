import { Routes } from '@angular/router';

export const APPLICANTS_ROUTES: Routes = [{ path: '', loadComponent: () => import('./pages/applicants-placeholder.page').then((module) => module.ApplicantsPlaceholderPage) }];
