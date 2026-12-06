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
      import('./pages/products/products.component').then((p) => p.ProductsComponent),
  },
  {
    path: 'create',
    loadComponent: () =>
      import('./pages/product-form/product-form.component').then((p) => p.ProductFormComponent),
  },
  {
    path: 'edit/:id',
    loadComponent: () =>
      import('./pages/product-form/product-form.component').then((p) => p.ProductFormComponent),
  },
];
