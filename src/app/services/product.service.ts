import { inject, Injectable} from '@angular/core';
import { Observable, map } from 'rxjs';
import { ProductData } from '../models/product.model';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  
  private client = inject(HttpClient);
  getProducts(): Observable<ProductData[]> {
    return this.client.get<{ products: ProductData[] }>('https://dummyjson.com/products')
      .pipe(
        map(response => response.products) 
      );
  }
  
  getProductDetails(id: string): Observable<ProductData> {
    const parsedNumber = Number(id)
  return this.client.get<ProductData>(`https://dummyjson.com/products/${parsedNumber}`);
}
}
