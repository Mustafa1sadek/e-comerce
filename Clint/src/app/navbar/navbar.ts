import { Component , OnInit} from '@angular/core';
import { ApiService } from '../services/get-api';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-navbar',
  imports: [CommonModule  , RouterModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss'
})
export class Navbar  implements OnInit {
  categories: any[] = [];
  products: any[] = [];
  dataOfUser:any
  isUser:boolean = false
  constructor(private api:ApiService){}

  ngOnInit(): void {
    this.loadCategories();

    this.api.isLogged.subscribe(isLogged => {
      this.isUser = isLogged;

      if (isLogged) {
        this.api.dataOfUser().subscribe(data => {
          this.dataOfUser = data.data.currentUser;
          console.log('data of user =>', this.dataOfUser);
        });
      } else {
        this.dataOfUser = null;
      }
    });
  }


  logOut(){
    localStorage.removeItem('token')
    this.api.logedOut()
  }

  loadCategories() {
    this.api.getCategories().subscribe({
      next: (res) => {
        console.log('response from API:', res);
        this.categories = res.data.categories;
      },
      error: (err) => console.error('API error:', err)
    });
  }

  getProductsByCategory(categoryName: string) {
    this.api.getProductsByCategory(categoryName).subscribe({
      next: (res) => {
        console.log('response from API:', res);
        this.products = res.products;
        console.log(this.products);

      },
      error: (err) => console.error('API error:', err)
    });
  }



}

