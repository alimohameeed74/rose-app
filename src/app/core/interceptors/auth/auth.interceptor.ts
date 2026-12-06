import { HttpInterceptorFn } from '@angular/common/http';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const token = sessionStorage.getItem('roseToken') as string;
  if (
    token &&
    (req.url.includes('/users/profile') ||
      req.url.includes('/cart') ||
      req.url.includes('/wishlist') ||
      req.url.includes('/review') ||
      req.url.includes('/users/account') ||
      req.url.includes('/users/change-password') ||
      req.url.includes('/users/email/request') ||
      req.url.includes('/users/email/confirm') ||
      req.url.includes('/addresses') ||
      req.url.includes('/notifications') ||
      req.url.includes('/orders') ||
      req.url.includes('/payments') ||
      ((req.method === 'DELETE' || req.method === 'POST' || req.method === 'PATCH') &&
        (req.url.includes('/categories') ||
          req.url.includes('/products') ||
          req.url.includes('/occasions'))))
  ) {
    const token_ = JSON.parse(token);
    req = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token_}`,
      },
    });
  }
  return next(req);
};
