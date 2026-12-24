import { Routes } from '@angular/router';

export const DOGS_ROUTES: Routes = [{ path: '', loadComponent: () => import('./pages/dogs-placeholder.page').then((module) => module.DogsPlaceholderPage) }];
