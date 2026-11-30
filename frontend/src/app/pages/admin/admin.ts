import { Component, signal, inject } from '@angular/core';
import { Location, DecimalPipe } from '@angular/common';
import { AnalyticsService } from '../../services/analytics.service';
import { SeatWarning } from '../../models/profile/seat-warning';
import { TopEvent } from '../../models/event/top-event';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [DecimalPipe],
  templateUrl: './admin.html',
  styleUrl: './admin.css',
})
export class Admin {
  totalUsers = signal(0);
  totalEvents = signal(0);
  totalBookings = signal(0);
  totalRevenue = signal(0);

  topEvents = signal<TopEvent[]>([]);

  seatWarnings = signal<SeatWarning[]>([]);

  private location = inject(Location);
  private analyticsService = inject(AnalyticsService);

  constructor() {
    this.loadDashboard();
  }

  loadDashboard(): void {
    this.analyticsService.getDashboard().subscribe({
      next: (data) => {
        this.totalUsers.set(data.totalUsers);
        this.totalEvents.set(data.totalEvents);
        this.totalBookings.set(data.totalBookings);
        this.totalRevenue.set(data.totalRevenue);

        this.topEvents.set(data.topEvents);
        this.seatWarnings.set(data.seatWarnings);
      },
      error: (error) => {
        console.error('Could not load dashboard.', error);
      },
    });
  }

  goBack() {
    this.location.back();
  }
}
