import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-terms-privacy',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './terms-privacy.html',
  styleUrl: './terms-privacy.css'
})
export class TermsPrivacyComponent {
  activeTab: 'terms' | 'privacy' = 'terms';

  constructor(private router: Router) {}

  switchTab(tab: 'terms' | 'privacy') {
    this.activeTab = tab;
  }

  goBack() {
    this.router.navigate(['/login']);
  }
}
