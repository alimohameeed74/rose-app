import { Component, inject, OnInit, signal, WritableSignal, DestroyRef } from '@angular/core';
import { TableModule } from 'primeng/table';
import { ButtonDirective } from 'primeng/button';
import { Skeleton } from 'primeng/skeleton';
import { AdminCategory } from '../../models/admin-category.js';
import { AdminCategoriesService } from '../../services/admin-categories.service.js';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
@Component({
  selector: 'app-categories',
  templateUrl: './categories.component.html',
  styleUrls: ['./categories.component.css'],
  imports: [TableModule, ButtonDirective, Skeleton],
})
export class CategoriesComponent implements OnInit {
  private adminCateoriesService = inject(AdminCategoriesService);
  private destroyRef = inject(DestroyRef);
  isLoading: WritableSignal<boolean> = signal(true);
  categories: WritableSignal<AdminCategory[]> = signal([]);

  skeletonRows: any[] = Array.from({ length: 8 }, () => ({
    id: 0,
    name: '',
    products: 0,
  }));
  constructor() {}

  ngOnInit() {
    this.getAllCategories();
  }

  getAllCategories() {
    this.isLoading.set(true);
    this.adminCateoriesService
      .getAllCategories()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res: AdminCategory[]) => {
          this.isLoading.set(false);

          this.categories.set(res);
        },
        error: (err) => {
          this.isLoading.set(false);
          this.categories.set([]);
        },
      });
  }
}
