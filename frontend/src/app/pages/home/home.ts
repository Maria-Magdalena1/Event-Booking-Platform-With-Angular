import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { EventService } from '../../services/event.service';
import { HomeEvent } from '../../models/event/home-event';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  events: HomeEvent[] = [];

  private eventService = inject(EventService);

  constructor() {
    this.loadEvents();
  }

  loadEvents() {
    this.eventService.getAllEvents<HomeEvent>().subscribe({
      next: (events) => {
        this.events = events;
      },
      error: (error) => {
        console.error('Error loading events: ', error);
      },
    });
  }
}
