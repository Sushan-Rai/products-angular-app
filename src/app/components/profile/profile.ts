import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { profileData } from '../../models/profile.model';
import { Router } from '@angular/router';

@Component({
  selector: 'app-profile',
  imports: [],
  templateUrl: './profile.html',
  styleUrl: './profile.css',
})
export class Profile implements OnInit{
  authService = inject(AuthService);
  router = inject(Router);
  prof = signal<profileData | null>(null);
  
  ngOnInit(): void {
    this.authService.getProfile().subscribe({
      next : (res) => this.prof.set(res),
      error : (err) => console.log(err)
    })
  }

  goDashboard(): void {
    this.router.navigate(['/dashboard']);
  }

  userEntries = computed(()=>{
    const profile = this.prof();

  if (!profile) {
    return [];
  }

  return Object.entries(profile).map(([key, value]) => ({
    key,
    value,
  }));
  })
}
