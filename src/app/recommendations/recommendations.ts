import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface ChatMessage {
  type: 'user' | 'ai';
  text: string;
  hasCard?: boolean;
  cardTitle?: string;
  cardContent?: string;
}

@Component({
  selector: 'app-recommendations',
  imports: [CommonModule, FormsModule],
  templateUrl: './recommendations.html',
  styleUrl: './recommendations.css'
})
export class RecommendationsComponent {
  selectedModel = 'Mistral 7B (FREE ✨)';
  message = '';

  models = ['Mistral 7B (FREE ✨)', 'llama3:latest', 'gpt-4', 'claude-3'];

  messages: ChatMessage[] = [
    {
      type: 'user',
      text: 'Reviewing previous strategy...'
    },
    {
      type: 'ai',
      text: 'This allocation (40% Stocks, 30% Bonds, 15% Real Estate, 10% Crypto, 5% Cash) is your personalized roadmap for building wealth with a balanced approach to growth and protection. with positive market momentum in your favor, this diversified mix positions you for success by balancing growth opportunities with protection. This is designed for your unique financial situation and goals. Remember: consistency and staying the course matter more than perfect timing. Let\'s execute this plan together!',
      hasCard: true,
      cardTitle: 'Suggested Allocation',
      cardContent: '40% Stocks, 30% Bonds, 15% Real Estate, 10% Crypto, 5% Cash'
    }
  ];

  sendMessage() {
    if (!this.message.trim()) return;

    this.messages.push({
      type: 'user',
      text: this.message
    });

    // Mock AI response
    setTimeout(() => {
      this.messages.push({
        type: 'ai',
        text: 'I am analyzing your new request based on your portfolio...'
      });
    }, 1000);

    this.message = '';
  }
}
