import { Component, inject } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  imports: [AsyncPipe],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {
  authService = inject(AuthService);
  router = inject(Router);

  user$ = this.authService.user$;

  clickProducts() {
    this.router.navigate(['/products']);
  }

  clickProductDetails() {
    const input = prompt('Please enter product id:');

    if (input === null) return;

    const productId = Number(input.trim());

    if (isNaN(productId) || productId <= 0) {
      alert('Invalid ID');
      return;
    }

    this.router.navigate(['/products', productId]);
  }

  profileDetails() {
    this.router.navigate(['/profile']);
  }
}