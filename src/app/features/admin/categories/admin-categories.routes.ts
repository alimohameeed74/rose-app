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
      import('./pages/categories/categories.component').then((p) => p.CategoriesComponent),
  },
  {
    path: 'create',
    loadComponent: () =>
      import('./pages/category-form/category-form.component').then((p) => p.CategoryFormComponent),
  },
  {
    path: 'edit/:id',
    loadComponent: () =>
      import('./pages/category-form/category-form.component').then((p) => p.CategoryFormComponent),
  },
];
