import { Component, DestroyRef, inject, OnInit, signal, WritableSignal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { MessageService } from 'primeng/api';
import { AdminOccssionsService } from '../../services/admin-occssions.service.js';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { AdminOccassion } from '../../models/admin-occassion.js';
import { InputText } from 'primeng/inputtext';
import { ErrMessComponent } from '../../../../../shared/components/err-mess/err-mess.component';
import { ButtonDirective } from 'primeng/button';

@Component({
  selector: 'app-occasion-form',
  templateUrl: './occasion-form.component.html',
  styleUrls: ['./occasion-form.component.css'],
  imports: [ReactiveFormsModule, InputText, ErrMessComponent, ButtonDirective],
})
export class OccasionFormComponent implements OnInit {
  private activatedRoute = inject(ActivatedRoute);
  private router = inject(Router);
  private fb = inject(FormBuilder);
  private adminOccssionsService = inject(AdminOccssionsService);
  private messageService = inject(MessageService);
  private destroyRef = inject(DestroyRef);

  occasionForm = this.fb.nonNullable.group({
    image: '',
    title: ['', [Validators.required, Validators.pattern(/^[a-zA-Z0-9][\s\S]{2,}$/)]],
    description: ['', [Validators.required, Validators.pattern(/^[a-zA-Z0-9][\s\S]{2,}$/)]],
  });
  isEdit: WritableSignal<boolean> = signal(false);
  occasionId: WritableSignal<string> = signal('');

  constructor() {}

  ngOnInit() {
    this.checkIfEdit();
  }

  get descriptionController() {
    return this.occasionForm.get('description')!;
  }
  get titleController() {
    return this.occasionForm.get('title')!;
  }

  checkIfEdit() {
    this.activatedRoute.paramMap.subscribe((param) => {
      const id = param.get('id');
      if (id) {
        this.isEdit.set(true);
        this.occasionId.set(id);
        this.getOccasionDetails(id);
      } else {
        this.isEdit.set(false);
      }
    });
  }

  submit() {
    if (this.isEdit()) {
      this.updateOccasion();
    } else {
      this.createOccasion();
    }
  }

  createOccasion() {
    this.adminOccssionsService.createOccasion(this.occasionForm.getRawValue()).subscribe({
      next: (res: any) => {
        this.messageService.add({
          severity: 'success',
          summary: 'Completed successfully.',
          detail: 'Occasion created successfully.',
        });
        this.goToList();
      },
    });
  }

  updateOccasion() {
    this.adminOccssionsService
      .updateOccasion(this.occasionId(), this.occasionForm.getRawValue())
      .subscribe({
        next: (res: any) => {
          this.messageService.add({
            severity: 'success',
            summary: 'Completed successfully.',
            detail: 'Ocassion updated successfully.',
          });
          this.goToList();
        },
      });
  }

  getOccasionDetails(id: string) {
    this.adminOccssionsService
      .getById(id)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res: AdminOccassion) => {
          this.occasionForm.patchValue({
            description: res.description,
            title: res.title,
          });
        },
        error: () => {
          this.messageService.add({
            severity: 'error',
            summary: 'Error Happened.',
            detail: "Can't find this occasion.",
          });

          this.goToList();
        },
      });
  }
  resetForm() {
    this.occasionForm.reset();
  }

  goToList() {
    this.router.navigate(['/admin/occasions/list']);
  }
}
