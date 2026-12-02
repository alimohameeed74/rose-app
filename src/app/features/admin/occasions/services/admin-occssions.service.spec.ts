/* tslint:disable:no-unused-variable */

import { TestBed, async, inject } from '@angular/core/testing';
import { AdminOccssionsService } from './admin-occssions.service';

describe('Service: AdminOccssions', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [AdminOccssionsService]
    });
  });

  it('should ...', inject([AdminOccssionsService], (service: AdminOccssionsService) => {
    expect(service).toBeTruthy();
  }));
});
