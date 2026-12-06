import { Component, DestroyRef, inject, OnInit, signal, WritableSignal } from '@angular/core';
import { AdminOccssionsService } from '../../services/admin-occssions.service.js';
import { AdminOccassion } from '../../models/admin-occassion.js';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { TableModule } from 'primeng/table';
import { Skeleton } from 'primeng/skeleton';
import { ButtonDirective } from 'primeng/button';
import { MessageService } from 'primeng/api';
import { VerifyEmail } from '../../../../auth/models/response/verify-email.js';
import { Router } from '@angular/router';

@Component({
  selector: 'app-occasions',
  templateUrl: './occasions.component.html',
  styleUrls: ['./occasions.component.css'],
  imports: [TableModule, Skeleton, ButtonDirective],
})
export class OccasionsComponent implements OnInit {
  private adminOccassionsService = inject(AdminOccssionsService);
  private destroyRef = inject(DestroyRef);
  private messageService = inject(MessageService);
  private router = inject(Router);

  deleteLoading: WritableSignal<boolean> = signal(false);
  deletedOccasionIds: WritableSignal<string[]> = signal([]);
  isLoading: WritableSignal<boolean> = signal(false);
  occassions: WritableSignal<AdminOccassion[]> = signal([]);
  isEdit: WritableSignal<boolean> = signal(false);

  skeletonRows: any[] = Array.from({ length: 8 }, () => ({
    id: 0,
    name: '',
    products: 0,
  }));
  constructor() {}

  ngOnInit() {
    this.getAllOccassions();
  }

  getAllOccassions() {
    this.isLoading.set(true);
    this.adminOccassionsService
      .getAllOccassions()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res: AdminOccassion[]) => {
          this.isLoading.set(false);

          this.occassions.set(res);
        },
        error: (err) => {
          this.isLoading.set(false);
          this.occassions.set([]);
        },
      });
  }

  deleteOccasion(id: string) {
    this.deletedOccasionIds().push(id);
    this.deleteLoading.set(true);
    this.adminOccassionsService
      .deleteOccasion(id)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res: VerifyEmail) => {
          this.deleteLoading.set(false);
          this.deletedOccasionIds.set(this.deletedOccasionIds().filter((item) => item !== id));
          this.messageService.add({
            severity: 'success',
            summary: 'Deleted successfully.',
            detail: 'occasion deleted.',
          });
          this.getAllOccassions();
        },
        error: () => {
          this.deleteLoading.set(false);
          this.deletedOccasionIds.set(this.deletedOccasionIds().filter((item) => item !== id));
        },
      });
  }

  goToForm(id: string = '', isEdit: boolean) {
    this.isEdit.set(isEdit);
    if (this.isEdit()) {
      this.router.navigate([`/admin/occasions/edit/${id}`]);
    } else {
      this.router.navigate([`/admin/occasions/create`]);
    }
  }
}
