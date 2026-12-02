import { Component, DestroyRef, inject, OnInit, signal, WritableSignal } from '@angular/core';
import { TableModule } from 'primeng/table';
import { AdminProductsService } from '../../services/admin-products.service.js';
import { AdminProduct } from '../../models/admin-product.js';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Skeleton } from 'primeng/skeleton';
import { ButtonDirective } from 'primeng/button';
import { CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-products',
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.css'],
  imports: [TableModule, Skeleton, ButtonDirective, CurrencyPipe],
})
export class ProductsComponent implements OnInit {
  private adminProductssService = inject(AdminProductsService);
  private destroyRef = inject(DestroyRef);
  isLoading: WritableSignal<boolean> = signal(true);
  products: WritableSignal<AdminProduct[]> = signal([]);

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
    this.getAllOccassions();
  }

  getAllOccassions() {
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
}
