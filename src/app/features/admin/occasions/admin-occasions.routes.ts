import { Route } from '@angular/router';

export const routes: Route[] = [
  {
    path: '',
    redirectTo: 'list',
    pathMatch: 'full',
  },
  {
    path: 'list',
    loadComponent: () =>
      import('./pages/occasions/occasions.component').then((p) => p.OccasionsComponent),
  },
  {
    path: 'create',
    loadComponent: () =>
      import('./pages/occasion-form/occasion-form.component').then((p) => p.OccasionFormComponent),
  },
  {
    path: 'edit/:id',
    loadComponent: () =>
      import('./pages/occasion-form/occasion-form.component').then((p) => p.OccasionFormComponent),
  },
];
