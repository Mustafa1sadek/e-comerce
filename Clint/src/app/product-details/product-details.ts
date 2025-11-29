import { Component , OnInit } from '@angular/core';
import { ApiService } from '../services/get-api';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-product-details',
  imports: [CommonModule , ],
  templateUrl: './product-details.html',
  styleUrl: './product-details.scss'
})
export class ProductDetails implements OnInit {
  constructor( private ApiService: ApiService , private route: ActivatedRoute, ) {}

  productId!: string;
  product: any;

  ngOnInit(): void {
    this.productId = this.route.snapshot.paramMap.get('id')!;
    this.ApiService.getProductById(this.productId).subscribe(res => {
      this.product = res.data.product;
    })
  }





}
