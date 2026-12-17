import { Component, inject } from '@angular/core';
import { Location, DecimalPipe } from '@angular/common';
import { AnalyticsService } from '../../services/analytics.service';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [DecimalPipe],
  templateUrl: './admin.html',
  styleUrl: './admin.css',
})
export class Admin {
  private location = inject(Location);
  private analyticsService = inject(AnalyticsService);
  dashboardResource = this.analyticsService.getDashboard();

  goBack() {
    this.location.back();
  }
}
