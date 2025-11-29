import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, shareReplay } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private baseUrl = 'http://localhost:3000/api';

  constructor(private http: HttpClient) {}

  getProducts() {
    return this.http.get<any>(`${this.baseUrl}/products`);
  }

  getCategories() {
    return this.http.get<any>(`${this.baseUrl}/categories`);
  }

  getProductsByCategory(categoryName: string) {
    return this.http.get<any>(`${this.baseUrl}/products/category/${categoryName}`);
  }

  getProductById(id: string) {
    return this.http.get<any>(`${this.baseUrl}/products/${id}`);
  }

  Register(body:any){
    return this.http.post<any>(`${this.baseUrl}/users/register` , body)
  }
  login(body:any){
    return this.http.post<any>(`${this.baseUrl}/users/login` , body)
  }

  dataOfUser(){
    return this.http.get<any>(`${this.baseUrl}/users/dataOfUser`);
  }


  refreshToken(){
    return this.http.get<any>(`${this.baseUrl}/users/refrshToken`)
  }

  isLogged = new BehaviorSubject<boolean>( localStorage.getItem('token') ? true : false);

  // Auth
  logedIn(){
    this.isLogged.next(true)
  }

  logedOut(){
    this.isLogged.next(false)
  }








}



