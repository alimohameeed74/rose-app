import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { ConfigService } from '../../../../core/services/config/config.service.js';
import { map, Observable } from 'rxjs';
import { AdminCategory } from '../models/admin-category.js';
import { ApiResponse } from '../../../../core/models/api-response.js';
import { Metadata } from '../../../home/occasions/models/occasion.js';
import { VerifyEmail } from '../../../auth/models/response/verify-email.js';

@Injectable({
  providedIn: 'root',
})
export class AdminCategoriesService {
  private httpClient = inject(HttpClient);
  private configService = inject(ConfigService);
  constructor() {}

  getAllCategories(): Observable<AdminCategory[]> {
    return this.httpClient
      .get<ApiResponse<{ data: AdminCategory[]; metadata: Metadata }>>(
        `${this.configService.devApiUrl_()}/categories?page=1&limit=50`,
      )
      .pipe(map((res) => res.payload.data));
  }
  deleteCategory(id: string): Observable<VerifyEmail> {
    return this.httpClient.delete<VerifyEmail>(
      `${this.configService.devApiUrl_()}/categories/${id}`,
    );
  }
}
