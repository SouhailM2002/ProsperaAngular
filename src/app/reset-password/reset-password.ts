import { Component, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute, RouterLink } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-reset-password',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './reset-password.html',
  styleUrl: './reset-password.css'
})
export class ResetPasswordComponent implements OnInit {
  token = signal('');
  newPassword = signal('');
  confirmPassword = signal('');
  showPassword = signal(false);
  showConfirmPassword = signal(false);
  loading = signal(false);
  validating = signal(true);
  tokenValid = signal(false);
  successMessage = signal('');
  errorMessage = signal('');

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private authService: AuthService
  ) {}

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      const resetToken = params['token'];
      if (resetToken) {
        this.token.set(resetToken);
        this.validateToken();
      } else {
        this.validating.set(false);
        this.errorMessage.set('No reset token provided. Please request a new password reset.');
      }
    });
  }

  validateToken() {
    this.authService.verifyResetToken(this.token()).subscribe({
      next: () => {
        this.validating.set(false);
        this.tokenValid.set(true);
      },
      error: () => {
        this.validating.set(false);
        this.tokenValid.set(false);
        this.errorMessage.set('Invalid or expired reset token. Please request a new password reset.');
      }
    });
  }

  resetPassword() {
    this.errorMessage.set('');
    this.successMessage.set('');

    if (!this.newPassword() || !this.confirmPassword()) {
      this.errorMessage.set('Please fill in all fields');
      return;
    }

    if (this.newPassword().length < 6) {
      this.errorMessage.set('Password must be at least 6 characters');
      return;
    }

    if (this.newPassword() !== this.confirmPassword()) {
      this.errorMessage.set('Passwords do not match');
      return;
    }

    this.loading.set(true);
    this.authService.resetPassword(
      this.token(),
      this.newPassword(),
      this.confirmPassword()
    ).subscribe({
      next: () => {
        this.loading.set(false);
        this.successMessage.set('Password reset successful! Redirecting to login...');
        setTimeout(() => {
          this.router.navigate(['/login']);
        }, 2000);
      },
      error: () => {
        this.loading.set(false);
        this.errorMessage.set('Failed to reset password. Please try again.');
      }
    });
  }

  togglePasswordVisibility() {
    this.showPassword.set(!this.showPassword());
  }

  toggleConfirmPasswordVisibility() {
    this.showConfirmPassword.set(!this.showConfirmPassword());
  }

  goBack(): void {
    this.router.navigate(['/login']);
  }
}
