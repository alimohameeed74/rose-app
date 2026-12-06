import { MessageService } from 'primeng/api';
import { Component, inject, OnInit, signal, WritableSignal, DestroyRef } from '@angular/core';
import { TableModule } from 'primeng/table';
import { ButtonDirective } from 'primeng/button';
import { Skeleton } from 'primeng/skeleton';
import { AdminCategory } from '../../models/admin-category.js';
import { AdminCategoriesService } from '../../services/admin-categories.service.js';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { VerifyEmail } from '../../../../auth/models/response/verify-email.js';
import { Router } from '@angular/router';
@Component({
  selector: 'app-categories',
  templateUrl: './categories.component.html',
  styleUrls: ['./categories.component.css'],
  imports: [TableModule, ButtonDirective, Skeleton],
})
export class CategoriesComponent implements OnInit {
  private adminCateoriesService = inject(AdminCategoriesService);
  private messageService = inject(MessageService);
  private destroyRef = inject(DestroyRef);
  private router = inject(Router);

  isLoading: WritableSignal<boolean> = signal(false);
  deleteLoading: WritableSignal<boolean> = signal(false);
  isEdit: WritableSignal<boolean> = signal(false);
  deletedCategoryIds: WritableSignal<string[]> = signal([]);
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

  deleteCategory(id: string) {
    this.deletedCategoryIds().push(id);
    this.deleteLoading.set(true);
    this.adminCateoriesService
      .deleteCategory(id)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res: VerifyEmail) => {
          this.deleteLoading.set(false);
          this.deletedCategoryIds.set(this.deletedCategoryIds().filter((item) => item !== id));
          this.messageService.add({
            severity: 'success',
            summary: 'Deleted successfully.',
            detail: 'category deleted.',
          });
          this.getAllCategories();
        },
        error: () => {
          this.deleteLoading.set(false);
          this.deletedCategoryIds.set(this.deletedCategoryIds().filter((item) => item !== id));
        },
      });
  }

  goToForm(id: string = '', isEdit: boolean) {
    this.isEdit.set(isEdit);
    if (this.isEdit()) {
      this.router.navigate([`/admin/categories/edit/${id}`]);
    } else {
      this.router.navigate([`/admin/categories/create`]);
    }
  }
}
