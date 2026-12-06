import { MessageService } from 'primeng/api';
import { Component, DestroyRef, inject, OnInit, signal, WritableSignal } from '@angular/core';
import { TableModule } from 'primeng/table';
import { AdminProductsService } from '../../services/admin-products.service.js';
import { AdminProduct } from '../../models/admin-product.js';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Skeleton } from 'primeng/skeleton';
import { ButtonDirective } from 'primeng/button';
import { CurrencyPipe } from '@angular/common';
import { VerifyEmail } from '../../../../auth/models/response/verify-email.js';
import { Router } from '@angular/router';

@Component({
  selector: 'app-products',
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.css'],
  imports: [TableModule, Skeleton, ButtonDirective, CurrencyPipe],
})
export class ProductsComponent implements OnInit {
  private adminProductssService = inject(AdminProductsService);
  private destroyRef = inject(DestroyRef);
  private messageService = inject(MessageService);
  private router = inject(Router);

  isLoading: WritableSignal<boolean> = signal(false);
  deleteLoading: WritableSignal<boolean> = signal(false);
  deletedProductIds: WritableSignal<string[]> = signal([]);
  products: WritableSignal<AdminProduct[]> = signal([]);
  isEdit: WritableSignal<boolean> = signal(false);

  skeletonRows: any[] = Array.from({ length: 8 }, () => ({
    id: 0,
    name: '',
    price: 0,
    stock: 0,
    sales: 0,
    ratings: 0,
  }));
  constructor() {}

  ngOnInit() {
    this.getAllProducts();
  }

  getAllProducts() {
    this.isLoading.set(true);
    this.adminProductssService
      .getAllProducts()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res: AdminProduct[]) => {
          this.isLoading.set(false);

          this.products.set(res);
        },
        error: (err) => {
          this.isLoading.set(false);
          this.products.set([]);
        },
      });
  }

  deleteProduct(id: string) {
    this.deletedProductIds().push(id);
    this.deleteLoading.set(true);
    this.adminProductssService
      .deleteProduct(id)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res: VerifyEmail) => {
          this.deleteLoading.set(false);
          this.deletedProductIds.set(this.deletedProductIds().filter((item) => item !== id));
          this.messageService.add({
            severity: 'success',
            summary: 'Deleted successfully.',
            detail: 'product deleted.',
          });
          this.getAllProducts();
        },
        error: () => {
          this.deleteLoading.set(false);
          this.deletedProductIds.set(this.deletedProductIds().filter((item) => item !== id));
        },
      });
  }

  goToForm(id: string = '', isEdit: boolean) {
    this.isEdit.set(isEdit);
    if (this.isEdit()) {
      this.router.navigate([`/admin/products/edit/${id}`]);
    } else {
      this.router.navigate([`/admin/products/create`]);
    }
  }
}
