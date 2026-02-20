import { HttpInterceptorFn } from '@angular/common/http';
import { environment } from '../../../environments/environment';

export const authInterceptor: HttpInterceptorFn = (req, next) => {

  const cloned = req.clone({
    setHeaders: {
      Authorization: `Bearer ${environment.tmdb.token}`
    }
  });

  return next(cloned);
};
