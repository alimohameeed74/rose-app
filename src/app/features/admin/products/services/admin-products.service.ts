import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { ConfigService } from '../../../../core/services/config/config.service.js';
import { AdminProduct } from '../models/admin-product.js';
import { map, Observable } from 'rxjs';
import { ApiResponse } from '../../../../core/models/api-response.js';
import { Metadata } from '../../../home/occasions/models/occasion.js';
import { VerifyEmail } from '../../../auth/models/response/verify-email.js';
import { AdminCreateProduct } from '../models/admin-create-product.js';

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
  getById(id: string): Observable<AdminProduct> {
    return this.httpClient
      .get<ApiResponse<{ product: AdminProduct }>>(
        `${this.configService.devApiUrl_()}/products/${id}`,
      )
      .pipe(map((res) => res.payload.product));
  }

  deleteProduct(id: string): Observable<VerifyEmail> {
    return this.httpClient.delete<VerifyEmail>(`${this.configService.devApiUrl_()}/products/${id}`);
  }

  createProduct(data: AdminCreateProduct): Observable<any> {
    return this.httpClient.post<any>(`${this.configService.devApiUrl_()}/products`, data);
  }
  updateProduct(id: string, data: { title: string; description: string }) {
    return this.httpClient.patch<any>(`${this.configService.devApiUrl_()}/products/${id}`, data);
  }
}
