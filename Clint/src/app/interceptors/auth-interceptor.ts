import { HttpInterceptorFn } from '@angular/common/http';
import { catchError } from 'rxjs';

export const authInterceptor: HttpInterceptorFn = (req, next) => {

  let modifiedReq = req
  const token = localStorage.getItem('token')
  if(token){
    modifiedReq = req.clone({
        setHeaders:{
        Authorization:`Bearer ${token}`
      }
    })
  }



  return next(modifiedReq)
  


};


