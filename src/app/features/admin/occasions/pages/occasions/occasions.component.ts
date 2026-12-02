import { Component, DestroyRef, inject, OnInit, signal, WritableSignal } from '@angular/core';
import { AdminOccssionsService } from '../../services/admin-occssions.service.js';
import { AdminOccassion } from '../../models/admin-occassion.js';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { TableModule } from 'primeng/table';
import { Skeleton } from 'primeng/skeleton';
import { ButtonDirective } from 'primeng/button';

@Component({
  selector: 'app-occasions',
  templateUrl: './occasions.component.html',
  styleUrls: ['./occasions.component.css'],
  imports: [TableModule, Skeleton, ButtonDirective],
})
export class OccasionsComponent implements OnInit {
  private adminOccassionsService = inject(AdminOccssionsService);
  private destroyRef = inject(DestroyRef);
  isLoading: WritableSignal<boolean> = signal(true);
  occassions: WritableSignal<AdminOccassion[]> = signal([]);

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
}
