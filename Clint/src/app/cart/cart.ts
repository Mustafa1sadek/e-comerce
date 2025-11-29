import { Component , OnInit} from '@angular/core';
import { ApiService } from '../services/get-api';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-cart',
  imports: [CommonModule],
  templateUrl: './cart.html',
  styleUrl: './cart.scss'
})
export class Cart implements OnInit {
  products: any[] = [];

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.loadProducts();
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

}
