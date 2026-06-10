import { Component, inject, OnInit, signal } from '@angular/core';
import { ProductService } from '../../services/product.service';
import { ProductData } from '../../models/product.model';
import { Router } from '@angular/router';

@Component({
  selector: 'app-products',
  imports: [],
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products implements OnInit{
  productService = inject(ProductService);
  router = inject(Router);
  public productdetailData = signal<ProductData[]>([]);

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.productService.getProducts().subscribe({
      next: (products) => {
        this.productdetailData.set(products); 
      },
      error: (err) => {
        console.error('Failed to load products in component', err);
      }
    });
  }

  viewProduct(id: number): void {
    this.router.navigate(['/products', id]);
  }

  goBack(): void {
    this.router.navigate(['/dashboard']);
  }
}
