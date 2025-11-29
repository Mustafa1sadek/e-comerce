import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../services/get-api';
import { Router , ActivatedRoute } from '@angular/router';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [CommonModule, RouterModule],
standalone: true,
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class Home implements OnInit {

  products: any[] = [];
  categories: any[] = [];

  constructor(private api: ApiService, private route:ActivatedRoute , private router: Router) {}

  ngOnInit(): void {
    this.loadCategories();
    this.watchCategoryChanges()
  }

  loadProducts() {
    this.api.getProducts().subscribe({
      next: (res) => {
        console.log('response from API:', res);
        this.products = res.data.slice(-12).reverse();
      },
      error: (err) => console.error('API error:', err)
    });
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
      },
      error: (err) => console.error('API error:', err)
    });
  }

  watchCategoryChanges(){

  this.route.queryParams.subscribe(params => {
      const category = params['category'];
      if (category) {
        this.getProductsByCategory(category);
      } else {
        this.loadProducts();
      }
    });
  }

  ShowDetails(id:string) {
    this.router.navigate(['/productDetails', id]);
  }

}



