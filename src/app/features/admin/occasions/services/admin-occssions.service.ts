import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { ConfigService } from '../../../../core/services/config/config.service.js';
import { map, Observable } from 'rxjs';
import { AdminOccassion } from '../models/admin-occassion.js';
import { Metadata } from '../../../home/occasions/models/occasion.js';
import { ApiResponse } from '../../../../core/models/api-response.js';
import { VerifyEmail } from '../../../auth/models/response/verify-email.js';

@Injectable({
  providedIn: 'root',
})
export class AdminOccssionsService {
  private httpClient = inject(HttpClient);
  private configService = inject(ConfigService);
  constructor() {}

  getAllOccassions(): Observable<AdminOccassion[]> {
    return this.httpClient
      .get<ApiResponse<{ data: AdminOccassion[]; metadata: Metadata }>>(
        `${this.configService.devApiUrl_()}/occasions?page=1&limit=20`,
      )
      .pipe(map((res) => res.payload.data));
  }

  deleteOccasion(id: string): Observable<VerifyEmail> {
    return this.httpClient.delete<VerifyEmail>(
      `${this.configService.devApiUrl_()}/occasions/${id}`,
    );
  }
}
