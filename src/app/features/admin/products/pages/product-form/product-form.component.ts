import { Component, DestroyRef, inject, OnInit, signal, WritableSignal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { InputText } from 'primeng/inputtext';
import { ErrMessComponent } from '../../../../../shared/components/err-mess/err-mess.component';
import { ButtonDirective } from 'primeng/button';
import { ActivatedRoute, Router } from '@angular/router';
import { AdminProductsService } from '../../services/admin-products.service.js';
import { MessageService } from 'primeng/api';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { AdminProduct } from '../../models/admin-product.js';
import { Select } from 'primeng/select';
import { AdminCategory } from '../../../categories/models/admin-category.js';
import { AdminCategoriesService } from '../../../categories/services/admin-categories.service.js';

@Component({
  selector: 'app-product-form',
  templateUrl: './product-form.component.html',
  styleUrls: ['./product-form.component.css'],
  imports: [ReactiveFormsModule, InputText, ErrMessComponent, ButtonDirective, Select],
})
export class ProductFormComponent implements OnInit {
  private activatedRoute = inject(ActivatedRoute);
  private router = inject(Router);
  private fb = inject(FormBuilder);
  private adminProductsService = inject(AdminProductsService);
  private adminCateoriesService = inject(AdminCategoriesService);

  private messageService = inject(MessageService);
  private destroyRef = inject(DestroyRef);

  productForm = this.fb.nonNullable.group({
    cover: '',
    title: ['', [Validators.required, Validators.pattern(/^[a-zA-Z0-9][\s\S]{2,}$/)]],
    description: ['', [Validators.required, Validators.pattern(/^[a-zA-Z0-9][\s\S]{2,}$/)]],
    stock: 1,
    price: 1,
    discountType: 'PERCENT',
    discountValue: 0,
    categoryId: [''],
    gallery: [[]],
  });
  isEdit: WritableSignal<boolean> = signal(false);
  ProductId: WritableSignal<string> = signal('');
  categories: WritableSignal<AdminCategory[]> = signal([]);

  constructor() {}

  ngOnInit() {
    this.checkIfEdit();
  }

  get descriptionController() {
    return this.productForm.get('description')!;
  }
  get titleController() {
    return this.productForm.get('title')!;
  }

  getAllCategories() {
    this.adminCateoriesService
      .getAllCategories()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res: AdminCategory[]) => {
          this.categories.set(res);
          if (!this.isEdit()) {
            this.productForm.patchValue({
              categoryId: res[0].id,
            });
          }
        },
        error: (err) => {
          this.categories.set([]);
        },
      });
  }

  checkIfEdit() {
    this.activatedRoute.paramMap.subscribe((param) => {
      const id = param.get('id');
      if (id) {
        this.isEdit.set(true);
        this.ProductId.set(id);
        this.getProductDetails(id);
      } else {
        this.isEdit.set(false);
      }
      this.getAllCategories();
    });
  }

  submit() {
    if (this.isEdit()) {
      this.updateProduct();
    } else {
      this.createProduct();
    }
  }

  createProduct() {
    this.adminProductsService.createProduct(this.productForm.getRawValue()).subscribe({
      next: (res: any) => {
        this.messageService.add({
          severity: 'success',
          summary: 'Completed successfully.',
          detail: 'Product created successfully.',
        });
        this.goToList();
      },
    });
  }

  updateProduct() {
    this.adminProductsService
      .updateProduct(this.ProductId(), this.productForm.getRawValue())
      .subscribe({
        next: (res: any) => {
          this.messageService.add({
            severity: 'success',
            summary: 'Completed successfully.',
            detail: 'Product updated successfully.',
          });
          this.goToList();
        },
      });
  }

  getProductDetails(id: string) {
    this.adminProductsService
      .getById(id)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res: AdminProduct) => {
          this.productForm.patchValue({
            description: res.description,
            title: res.title,
            categoryId: res.categoryId,
            cover: res.cover!,
            discountType: res.discountType,
            discountValue: +res.discountValue,
            gallery: JSON.parse(res.gallery),
            price: +res.price,
            stock: res.stock,
          });
        },
        error: () => {
          this.messageService.add({
            severity: 'error',
            summary: 'Error Happened.',
            detail: "Can't find this Product.",
          });

          this.goToList();
        },
      });
  }
  resetForm() {
    this.productForm.reset();
  }

  goToList() {
    this.router.navigate(['/admin/products/list']);
  }
}
