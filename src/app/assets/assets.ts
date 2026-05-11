import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-assets',
  imports: [CommonModule],
  templateUrl: './assets.html',
  styleUrl: './assets.css'
})
export class AssetsComponent {
  totalBalance = 124500.75;
  dailyChange = 1250.50;
  dailyChangePercent = 1.02;

  assets = [
    { name: 'Apple Inc.', symbol: 'AAPL', type: 'Stock', value: 45000.00, change: 2.4, icon: '🍎' },
    { name: 'Bitcoin', symbol: 'BTC', type: 'Crypto', value: 32400.50, change: -1.2, icon: '₿' },
    { name: 'S&P 500 ETF', symbol: 'VOO', type: 'Fund', value: 28100.25, change: 0.8, icon: '📈' },
    { name: 'High Yield Savings', symbol: 'CASH', type: 'Cash', value: 19000.00, change: 0.0, icon: '💵' },
    { name: 'Tesla Inc.', symbol: 'TSLA', type: 'Stock', value: 12500.00, change: -3.5, icon: '⚡' },
    { name: 'Ethereum', symbol: 'ETH', type: 'Crypto', value: 8400.75, change: 4.1, icon: '⟠' },
    { name: 'NVIDIA Corp', symbol: 'NVDA', type: 'Stock', value: 35600.20, change: 5.2, icon: '🖥️' },
    { name: 'Real Estate Trust', symbol: 'VNQ', type: 'REIT', value: 14200.00, change: 0.3, icon: '🏢' },
    { name: 'Gold Trust', symbol: 'GLD', type: 'Commodity', value: 5400.00, change: 1.1, icon: '🪙' },
    { name: 'Microsoft', symbol: 'MSFT', type: 'Stock', value: 22100.50, change: 0.6, icon: '🪟' },
    { name: 'Solana', symbol: 'SOL', type: 'Crypto', value: 3100.00, change: -2.8, icon: '☀️' }
  ];
}
