import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { ConfigService } from '../../../../core/services/config/config.service.js';
import { AdminProduct } from '../models/admin-product.js';
import { map, Observable } from 'rxjs';
import { ApiResponse } from '../../../../core/models/api-response.js';
import { Metadata } from '../../../home/occasions/models/occasion.js';

@Injectable({
  providedIn: 'root',
})
export class AdminProductsService {
  private httpClient = inject(HttpClient);
  private configService = inject(ConfigService);
  constructor() {}

  getAllProducts(): Observable<AdminProduct[]> {
    return this.httpClient
      .get<ApiResponse<{ data: AdminProduct[]; metadata: Metadata }>>(
        `${this.configService.devApiUrl_()}/products?page=1&limit=100`,
      )
      .pipe(map((res) => res.payload.data));
  }
}
