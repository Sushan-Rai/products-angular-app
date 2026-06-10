import { Component, inject, signal } from '@angular/core';
import { LoginData } from '../../models/login.model';
import { AuthService } from '../../services/auth.service';
import { FormField, form } from '@angular/forms/signals';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [FormField],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  loginData = signal<LoginData>({
    username: '',
    password: '',
  });
  loginForm = form(this.loginData);
  router = inject(Router);
  authService = inject(AuthService);

  errorMessage = signal<string | null>(null);
  isLoading = signal<boolean>(false);

  click() {
    const username = this.loginForm.username().value();
    const password = this.loginForm.password().value();

    if (!username || !password) {
      this.errorMessage.set('Username and password are required');
      return;
    }

    this.isLoading.set(true);
    this.errorMessage.set(null);

    this.authService.login(username, password).subscribe({
      next: () => {
        this.isLoading.set(false);
        this.router.navigate(['/dashboard']);
      },
      error: (err) => {
        this.isLoading.set(false);
        this.errorMessage.set(err.error?.message || 'Invalid username or password');
      }
    });
  }
}
