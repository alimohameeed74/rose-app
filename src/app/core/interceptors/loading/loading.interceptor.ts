import { AuthService } from './../../../features/auth/services/auth.service';
import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { LoadingService } from '../../services/loading/loading.service.js';
import { finalize } from 'rxjs';
import { Role } from '../../enums/role.enum.js';

export const loadingInterceptor: HttpInterceptorFn = (req, next) => {
  const loadingService = inject(LoadingService);
  const authService = inject(AuthService);
  const role = Role;
  if (
    req.url.includes('/users/profile') ||
    (authService.loggedUserData_()?.role === role.ADMIN &&
      (req.url.includes('/categories') ||
        req.url.includes('/products') ||
        req.url.includes('/occasions')))
  ) {
    loadingService.show();
  }
  return next(req).pipe(finalize(() => loadingService.hide()));
};
