import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-forgot-password',
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './forgot-password.html',
  styleUrl: './forgot-password.css'
})
export class ForgotPasswordComponent {
  email = signal('');
  loading = signal(false);
  successMessage = signal('');
  errorMessage = signal('');

  constructor(private router: Router, private authService: AuthService) {}

  goBack(): void {
    this.router.navigate(['/login']);
  }

  sendResetLink(): void {
    this.errorMessage.set('');
    this.successMessage.set('');

    if (!this.email()) {
      this.errorMessage.set('Please enter your email');
      return;
    }

    this.loading.set(true);
    this.authService.forgotPassword(this.email()).subscribe({
      next: () => {
        this.loading.set(false);
        this.successMessage.set('Reset link sent to your email! Check your inbox.');
        setTimeout(() => {
          this.router.navigate(['/login']);
        }, 2000);
      },
      error: () => {
        this.loading.set(false);
        this.errorMessage.set('Failed to send reset link. Please try again.');
      }
    });
  }
}
