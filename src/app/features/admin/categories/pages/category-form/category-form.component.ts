import { AdminCategory } from './../../models/admin-category';
import { ActivatedRoute, Router } from '@angular/router';
import { Component, DestroyRef, inject, OnInit, signal, WritableSignal } from '@angular/core';
import { ButtonDirective } from 'primeng/button';
import { InputText } from 'primeng/inputtext';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ErrMessComponent } from '../../../../../shared/components/err-mess/err-mess.component';
import { AdminCategoriesService } from '../../services/admin-categories.service.js';
import { MessageService } from 'primeng/api';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-category-form',
  templateUrl: './category-form.component.html',
  styleUrls: ['./category-form.component.css'],
  imports: [ButtonDirective, InputText, ReactiveFormsModule, ErrMessComponent],
})
export class CategoryFormComponent implements OnInit {
  private activatedRoute = inject(ActivatedRoute);
  private router = inject(Router);
  private fb = inject(FormBuilder);
  private adminCateoriesService = inject(AdminCategoriesService);
  private messageService = inject(MessageService);
  private destroyRef = inject(DestroyRef);

  categoryForm = this.fb.nonNullable.group({
    image: '',
    title: ['', [Validators.required, Validators.pattern(/^[a-zA-Z0-9][\s\S]{2,}$/)]],
    description: ['', [Validators.required, Validators.pattern(/^[a-zA-Z0-9][\s\S]{2,}$/)]],
  });
  isEdit: WritableSignal<boolean> = signal(false);
  categoryId: WritableSignal<string> = signal('');

  constructor() {}

  ngOnInit() {
    this.checkIfEdit();
  }

  get descriptionController() {
    return this.categoryForm.get('description')!;
  }
  get titleController() {
    return this.categoryForm.get('title')!;
  }

  checkIfEdit() {
    this.activatedRoute.paramMap.subscribe((param) => {
      const id = param.get('id');
      if (id) {
        this.isEdit.set(true);
        this.categoryId.set(id);
        this.getCategoryDetails(id);
      } else {
        this.isEdit.set(false);
      }
    });
  }

  submit() {
    if (this.isEdit()) {
      this.updateCategory();
    } else {
      this.createCategory();
    }
  }

  createCategory() {
    this.adminCateoriesService.createCategory(this.categoryForm.getRawValue()).subscribe({
      next: (res: any) => {
        this.messageService.add({
          severity: 'success',
          summary: 'Completed successfully.',
          detail: 'Category created successfully.',
        });
        this.goToList();
      },
    });
  }

  updateCategory() {
    this.adminCateoriesService
      .updateCategory(this.categoryId(), this.categoryForm.getRawValue())
      .subscribe({
        next: (res: any) => {
          this.messageService.add({
            severity: 'success',
            summary: 'Completed successfully.',
            detail: 'Category updated successfully.',
          });
          this.goToList();
        },
      });
  }

  getCategoryDetails(id: string) {
    this.adminCateoriesService
      .getCategoryById(id)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res: AdminCategory) => {
          this.categoryForm.patchValue({
            description: res.description,
            title: res.title,
          });
        },
        error: () => {
          this.messageService.add({
            severity: 'error',
            summary: 'Error Happened.',
            detail: "Can't find this category.",
          });

          this.goToList();
        },
      });
  }
  resetForm() {
    this.categoryForm.reset();
  }

  goToList() {
    this.router.navigate(['/admin/categories/list']);
  }
}
