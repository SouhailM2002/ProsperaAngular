import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-home',
  imports: [CommonModule, FormsModule],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class HomeComponent {
  selectedTab = 'latest';
  searchQuery = '';

  newsList = [
    {
      source: 'Successful-blog.com',
      title: 'Simple Sales Strategies That Increase Revenue Fast and Effectively',
      description: 'Simple sales strategies can transform a struggling business into a high-performing revenue engine without overcomplicating your operations. In today\'s...',
      category: 'neutral',
      date: '2026-05-10T23:00+01:00',
      image: 'https://via.placeholder.com/300x150'
    },
    {
      source: 'Financial Times',
      title: 'Market Rally Continues as Investors Show Strong Appetite',
      description: 'Global markets continue their upward trajectory with investors showing renewed confidence in tech and energy sectors.',
      category: 'positive',
      date: '2026-05-10T22:30+01:00',
      image: 'https://via.placeholder.com/300x150'
    }
  ];

  selectTab(tab: string): void {
    this.selectedTab = tab;
  }

  search(): void {
    console.log('Searching for:', this.searchQuery);
  }
}
