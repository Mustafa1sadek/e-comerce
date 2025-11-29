// import { HttpInterceptorFn } from '@angular/common/http';
// import { catchError } from 'rxjs';

// export const authInterceptor: HttpInterceptorFn = (req, next) => {

//   let modifiedReq = req
//   const token = localStorage.getItem('token')
//   if(token){
//     modifiedReq = req.clone({
//         setHeaders:{
//         Authorization:`Bearer ${token}`
//       }
//     })
//   }



//   return next(modifiedReq).pipe(
//     catchError((_err)=>{

//     })
//   )



// };


import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { ApiService } from '../services/get-api';
import { catchError, switchMap, throwError } from 'rxjs';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const api = inject(ApiService);

  let modifiedReq = req;
  const token = localStorage.getItem('token');
  if (token) {
    modifiedReq = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    });
  }

  return next(modifiedReq).pipe(
    catchError((err: HttpErrorResponse) => {
      if (err.status === 401) {
        // 401 -> access token انتهى، نستخدم refresh token
        return api.refreshToken().pipe(
          switchMap((data: any) => {
            const newToken = data.data.token;
            localStorage.setItem('token', newToken);
            // نكرر الطلب الأصلي بالـ token الجديد
            const retryReq = req.clone({
              setHeaders: {
                Authorization: `Bearer ${newToken}`
              }
            });
            return next(retryReq);
          })
        );
      }
      return throwError(() => err);
    })
  );
};

