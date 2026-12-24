import { Routes } from '@angular/router';

export const MATCHING_ROUTES: Routes = [{ path: '', loadComponent: () => import('./pages/matching-placeholder.page').then((module) => module.MatchingPlaceholderPage) }];
