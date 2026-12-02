import { Route } from '@angular/router';

export const routes: Route[] = [
  {
    path: '',
    redirectTo: 'overview',
    pathMatch: 'full',
  },
  {
    path: 'overview',
    loadComponent: () =>
      import('./overview/pages/overview/overview.component').then((p) => p.OverviewComponent),
  },
  {
    path: 'categories',
    loadChildren: () => import('./categories/admin-categories.routes').then((r) => r.routes),
  },
  {
    path: 'occasions',
    loadChildren: () => import('./occasions/admin-occasions.routes').then((r) => r.routes),
  },
  {
    path: 'products',
    loadComponent: () =>
      import('./products/pages/products/products.component').then((p) => p.ProductsComponent),
  },
];
