import {
  HttpEvent,
  HttpHandlerFn,
  HttpInterceptorFn,
  HttpRequest,
  HttpResponse
} from '@angular/common/http';
import { tap } from 'rxjs/operators';
import { User } from '../../features/auth/models/user.model';

export const authInterceptor: HttpInterceptorFn = (
  req: HttpRequest<unknown>,
  next: HttpHandlerFn
) => {
  const userId = localStorage.getItem('userId');

  let modifiedReq = req;

  if (userId) {
    modifiedReq = req.clone({
      setHeaders: {
        Authorization: `Bearer ${userId}`
      }
    });
  }

  return next(modifiedReq).pipe(
    tap((event: HttpEvent<unknown>) => {
      if (
        event instanceof HttpResponse &&
        req.method === 'GET' &&
        req.url.includes('/users')
      ) {
        const body = event.body;

        if (Array.isArray(body) && body.length > 0) {
          const user = body[0] as User;

          localStorage.setItem('userId', user.id.toString());
          localStorage.setItem('currentUser', JSON.stringify(user));
        }
      }
    })
  );
};