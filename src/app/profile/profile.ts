import { Component, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="profile-container">
      <!-- Page Header -->
      <div class="page-header">
        <h1 class="page-title">Profile</h1>
        <p class="page-subtitle">Manage your account and preferences</p>
      </div>

      <!-- Profile Card -->
      <div class="profile-card">
        <!-- Avatar Section -->
        <div class="avatar-section">
          <div class="avatar">{{ profileData.avatar }}</div>
          <div class="user-info">
            <h2 class="user-name">{{ profileData.fullName }}</h2>
            <p class="user-email">{{ profileData.email }}</p>
            <p class="member-since">Member since {{ profileData.joinDate }}</p>
          </div>
          <button class="edit-btn" (click)="toggleEdit()">
            {{ isEditing() ? '✕' : '✏️' }}
          </button>
        </div>

        <!-- Profile Details Section -->
        <div class="details-section">
          <h3 class="section-title">Personal Information</h3>

          <!-- Full Name -->
          <div class="detail-item">
            <label class="detail-label">Full Name</label>
            <div *ngIf="!isEditing()" class="detail-value">{{ profileData.fullName }}</div>
            <input
              *ngIf="isEditing()"
              type="text"
              class="detail-input"
              [(ngModel)]="editedData.fullName"
            />
          </div>

          <!-- Email -->
          <div class="detail-item">
            <label class="detail-label">Email Address</label>
            <div *ngIf="!isEditing()" class="detail-value">{{ profileData.email }}</div>
            <input
              *ngIf="isEditing()"
              type="email"
              class="detail-input"
              [(ngModel)]="editedData.email"
            />
          </div>

          <!-- Phone -->
          <div class="detail-item">
            <label class="detail-label">Phone Number</label>
            <div *ngIf="!isEditing()" class="detail-value">{{ profileData.phone }}</div>
            <input
              *ngIf="isEditing()"
              type="tel"
              class="detail-input"
              [(ngModel)]="editedData.phone"
            />
          </div>

          <!-- Location -->
          <div class="detail-item">
            <label class="detail-label">Location</label>
            <div *ngIf="!isEditing()" class="detail-value">{{ profileData.location }}</div>
            <input
              *ngIf="isEditing()"
              type="text"
              class="detail-input"
              [(ngModel)]="editedData.location"
            />
          </div>

          <!-- Save Button -->
          <button
            *ngIf="isEditing()"
            class="save-btn"
            (click)="saveProfile()"
          >
            Save Changes
          </button>
        </div>
      </div>

      <!-- Account Settings -->
      <div class="settings-card">
        <h3 class="section-title">Account Settings</h3>
        <div class="settings-list">
          <div class="setting-item" *ngFor="let setting of accountSettings; let i = index">
            <div class="setting-info">
              <label class="setting-label">{{ setting.label }}</label>
            </div>
            <button
              class="toggle-switch"
              [class.enabled]="setting.enabled"
              (click)="toggleSetting(i)"
            >
              <span class="toggle-circle"></span>
            </button>
          </div>
        </div>
      </div>

      <!-- Danger Zone -->
      <div class="danger-card">
        <h3 class="section-title">Danger Zone</h3>
        <button class="logout-btn" (click)="logout()">
          🚪 Logout
        </button>
      </div>
    </div>
  `,
  styles: [`
    /* Profile Page Styles */

    .profile-container {
      padding: 24px;
      max-width: 600px;
      margin: 0 auto;
    }

    .page-header {
      margin-bottom: 28px;
    }

    .page-title {
      margin: 0;
      font-size: 28px;
      font-weight: 700;
      color: #1a1a1a;
      margin-bottom: 4px;
    }

    .page-subtitle {
      margin: 0;
      font-size: 14px;
      color: #999;
    }

    /* Profile Card */
    .profile-card {
      background: white;
      border: 1px solid #e0e0e0;
      border-radius: 12px;
      margin-bottom: 20px;
      overflow: hidden;
    }

    /* Avatar Section */
    .avatar-section {
      padding: 24px;
      background: linear-gradient(135deg, #f5f5f5 0%, #fafafa 100%);
      display: flex;
      align-items: center;
      gap: 16px;
      position: relative;
      border-bottom: 1px solid #e0e0e0;
    }

    .avatar {
      width: 80px;
      height: 80px;
      background: #1a1a1a;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 40px;
      flex-shrink: 0;
    }

    .user-info {
      flex: 1;
    }

    .user-name {
      margin: 0;
      font-size: 20px;
      font-weight: 700;
      color: #1a1a1a;
      margin-bottom: 4px;
    }

    .user-email {
      margin: 0;
      font-size: 14px;
      color: #666;
      margin-bottom: 4px;
    }

    .member-since {
      margin: 0;
      font-size: 12px;
      color: #999;
    }

    .edit-btn {
      background: white;
      border: 1px solid #ddd;
      width: 40px;
      height: 40px;
      border-radius: 8px;
      cursor: pointer;
      font-size: 20px;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: all 0.3s ease;
    }

    .edit-btn:hover {
      background: #1a1a1a;
      color: white;
      border-color: #1a1a1a;
    }

    /* Details Section */
    .details-section {
      padding: 24px;
    }

    .section-title {
      margin: 0;
      font-size: 16px;
      font-weight: 700;
      color: #1a1a1a;
      margin-bottom: 20px;
    }

    .detail-item {
      margin-bottom: 20px;
    }

    .detail-label {
      display: block;
      font-size: 12px;
      font-weight: 600;
      color: #999;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      margin-bottom: 8px;
    }

    .detail-value {
      font-size: 15px;
      color: #1a1a1a;
      padding: 10px 0;
      border-bottom: 1px solid #e0e0e0;
      word-break: break-word;
    }

    .detail-input {
      width: 100%;
      padding: 12px;
      border: 1px solid #ddd;
      border-radius: 8px;
      font-size: 15px;
      font-family: inherit;
      background: #f9f9f9;
      transition: all 0.3s ease;
    }

    .detail-input:focus {
      outline: none;
      border-color: #d4af37;
      background: white;
      box-shadow: 0 0 0 3px rgba(212, 175, 55, 0.1);
    }

    .save-btn {
      width: 100%;
      padding: 12px;
      background: #1a1a1a;
      color: white;
      border: none;
      border-radius: 8px;
      font-size: 14px;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.3s ease;
      margin-top: 12px;
    }

    .save-btn:hover {
      background: #333;
      transform: translateY(-2px);
    }

    /* Settings Card */
    .settings-card {
      background: white;
      border: 1px solid #e0e0e0;
      border-radius: 12px;
      padding: 24px;
      margin-bottom: 20px;
    }

    .settings-list {
      display: flex;
      flex-direction: column;
      gap: 16px;
    }

    .setting-item {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 12px 0;
      border-bottom: 1px solid #f0f0f0;
    }

    .setting-item:last-child {
      border-bottom: none;
    }

    .setting-info {
      flex: 1;
    }

    .setting-label {
      font-size: 14px;
      color: #1a1a1a;
      font-weight: 500;
      margin: 0;
    }

    /* Toggle Switch */
    .toggle-switch {
      width: 50px;
      height: 28px;
      background: #ddd;
      border: none;
      border-radius: 14px;
      position: relative;
      cursor: pointer;
      transition: all 0.3s ease;
    }

    .toggle-switch.enabled {
      background: #d4af37;
    }

    .toggle-circle {
      position: absolute;
      width: 24px;
      height: 24px;
      background: white;
      border-radius: 50%;
      top: 2px;
      left: 2px;
      transition: left 0.3s ease;
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    }

    .toggle-switch.enabled .toggle-circle {
      left: 24px;
    }

    /* Danger Card */
    .danger-card {
      background: white;
      border: 1px solid #e0e0e0;
      border-radius: 12px;
      padding: 24px;
    }

    .logout-btn {
      width: 100%;
      padding: 12px;
      background: #ff4444;
      color: white;
      border: none;
      border-radius: 8px;
      font-size: 14px;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.3s ease;
    }

    .logout-btn:hover {
      background: #cc0000;
      transform: translateY(-2px);
    }

    @media (max-width: 480px) {
      .profile-container {
        padding: 16px;
      }

      .page-title {
        font-size: 24px;
      }

      .avatar-section {
        padding: 16px;
        flex-wrap: wrap;
      }

      .avatar {
        width: 70px;
        height: 70px;
        font-size: 36px;
      }

      .user-name {
        font-size: 18px;
      }

      .details-section,
      .settings-card,
      .danger-card {
        padding: 16px;
      }

      .section-title {
        font-size: 15px;
        margin-bottom: 16px;
      }

      .detail-item {
        margin-bottom: 16px;
      }

      .detail-value {
        font-size: 14px;
      }

      .detail-input {
        font-size: 16px;
      }

      .toggle-switch {
        width: 44px;
        height: 24px;
      }

      .toggle-circle {
        width: 20px;
        height: 20px;
      }

      .toggle-switch.enabled .toggle-circle {
        left: 20px;
      }
    }
  `]
})
export class ProfileComponent implements OnInit {
  isEditing = signal(false);
  loading = signal(false);
  error = signal('');
  success = signal('');
  
  profileData = {
    fullName: 'User',
    email: '',
    phone: '',
    location: '',
    joinDate: 'January 15, 2026',
    avatar: '👤'
  };

  editedData = { ...this.profileData };

  accountSettings = [
    { label: 'Email Notifications', enabled: true },
    { label: 'Push Notifications', enabled: false },
    { label: 'Weekly Reports', enabled: true },
    { label: 'Two-Factor Authentication', enabled: false }
  ];

  constructor(private authService: AuthService, private router: Router) {}

  ngOnInit(): void {
    this.loadProfile();
  }

  loadProfile(): void {
    this.loading.set(true);
    this.authService.getProfile().subscribe({
      next: (user) => {
        this.profileData = {
          fullName: user.fullName,
          email: user.email,
          phone: user.phone,
          location: user.location,
          joinDate: 'January 15, 2026',
          avatar: '👤'
        };
        this.editedData = { ...this.profileData };
        
        this.accountSettings = [
          { label: 'Email Notifications', enabled: user.emailNotifications },
          { label: 'Push Notifications', enabled: user.pushNotifications },
          { label: 'Weekly Reports', enabled: user.weeklyReports },
          { label: 'Two-Factor Authentication', enabled: user.twoFactorAuth }
        ];
        this.loading.set(false);
      },
      error: (error) => {
        this.error.set('Error loading profile');
        this.loading.set(false);
      }
    });
  }

  toggleEdit(): void {
    this.isEditing.set(!this.isEditing());
    if (!this.isEditing()) {
      this.editedData = { ...this.profileData };
    }
  }

  saveProfile(): void {
    this.loading.set(true);
    this.error.set('');
    this.success.set('');

    const profileUpdate = {
      fullName: this.editedData.fullName,
      email: this.editedData.email,
      phone: this.editedData.phone,
      location: this.editedData.location
    };

    const settingsUpdate = {
      emailNotifications: this.accountSettings[0].enabled,
      pushNotifications: this.accountSettings[1].enabled,
      weeklyReports: this.accountSettings[2].enabled,
      twoFactorAuth: this.accountSettings[3].enabled
    };

    this.authService.updateProfile(profileUpdate).subscribe({
      next: () => {
        this.authService.updateSettings(settingsUpdate).subscribe({
          next: () => {
            this.profileData = { ...this.editedData };
            this.isEditing.set(false);
            this.success.set('Profile updated successfully!');
            this.loading.set(false);
            setTimeout(() => this.success.set(''), 3000);
          },
          error: (error) => {
            this.error.set('Error updating settings');
            this.loading.set(false);
          }
        });
      },
      error: (error) => {
        this.error.set('Error updating profile');
        this.loading.set(false);
      }
    });
  }

  toggleSetting(index: number): void {
    this.accountSettings[index].enabled = !this.accountSettings[index].enabled;
  }

  logout(): void {
    this.authService.logout().subscribe({
      next: () => {
        this.authService.removeToken();
        this.router.navigate(['/login']);
      },
      error: (error) => {
        this.authService.removeToken();
        this.router.navigate(['/login']);
      }
    });
  }
}

