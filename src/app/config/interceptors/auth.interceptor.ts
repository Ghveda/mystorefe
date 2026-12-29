
import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';
import { UserService } from '../../services/user.service';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
    const userService = inject(UserService);
    const router = inject(Router);

    return next(req).pipe(
        catchError((error) => {
            if (error.status === 401) {
                userService.logout();
                router.navigate(['/']);
            }

            return throwError(() => error);
        })
    );
};
