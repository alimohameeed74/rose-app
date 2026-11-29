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
    loadComponent: () =>
      import('./categories/pages/categories/categories.component').then(
        (p) => p.CategoriesComponent,
      ),
  },
  {
    path: 'occasions',
    loadComponent: () =>
      import('./occasions/pages/occasions/occasions.component').then((p) => p.OccasionsComponent),
  },
  {
    path: 'products',
    loadComponent: () =>
      import('./products/pages/products/products.component').then((p) => p.ProductsComponent),
  },
];
