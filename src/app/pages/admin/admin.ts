import { Component, inject, ChangeDetectionStrategy } from '@angular/core';
import { Location, DecimalPipe } from '@angular/common';
import { AnalyticsService } from '../../services/analytics.service';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [DecimalPipe],
  templateUrl: './admin.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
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
