import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { ProductData } from '../../models/product.model';

@Component({
  selector: 'app-product-details',
  imports: [],
  templateUrl: './product-details.html',
  styleUrl: './product-details.css',
})
export class ProductDetails implements OnInit {
  private route = inject(ActivatedRoute);
  private productService = inject(ProductService);
  private router = inject(Router);
  public productdetailData = signal<ProductData | null>(null);
  productId = signal<string | null>('');

  ngOnInit() {
    this.route.paramMap.subscribe(params => {
      const id = params.get('id');

      this.productId.set(id);

      if (id !== null) {
        this.productService.getProductDetails(id).subscribe({
          next: (data) => {
            this.productdetailData.set(data);
          },
          error: (err) => {
            console.error('Failed to load product details in component', err);
          }
        });
      }
    });
  }

  goBack(): void {
    this.router.navigate(['/products']);
  }

  goDashboard(): void {
    this.router.navigate(['/dashboard']);
  }
}
