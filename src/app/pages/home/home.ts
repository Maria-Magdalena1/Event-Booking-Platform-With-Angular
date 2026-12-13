import { Component, inject, ChangeDetectionStrategy } from '@angular/core';
import { RouterLink } from '@angular/router';
import { EventService } from '../../services/event.service';
import { HomeEvent } from '../../models/event/home-event';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './home.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './home.css',
})
export class Home {
  //events = signal<HomeEvent[]>([]);

  private eventService = inject(EventService);

  eventsResource = this.eventService.getAllEvents<HomeEvent>();

  //constructor() {
  //  this.loadEvents();
  //}

  //loadEvents() {
  //  this.eventService.getAllEvents<HomeEvent>().subscribe({
  //  next: (events) => {
  //  this.events.set(events);
  // },
  //error: (error) => {
  //   console.error('Error loading events: ', error);
  // },
  //  });
  //}
}
