/* tslint:disable:no-unused-variable */

import { TestBed, async, inject } from '@angular/core/testing';
import { AdminProductsService } from './admin-products.service';

describe('Service: AdminProducts', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [AdminProductsService]
    });
  });

  it('should ...', inject([AdminProductsService], (service: AdminProductsService) => {
    expect(service).toBeTruthy();
  }));
});
