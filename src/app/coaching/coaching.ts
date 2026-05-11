import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-coaching',
  imports: [CommonModule],
  templateUrl: './coaching.html',
  styleUrl: './coaching.css'
})
export class CoachingComponent {
  progressPercentage = 30;
  completedTasks = 3;
  totalTasks = 10;
  
  doneStats = 0;
  pendingStats = 0;
  milestoneStats = 0;
}
