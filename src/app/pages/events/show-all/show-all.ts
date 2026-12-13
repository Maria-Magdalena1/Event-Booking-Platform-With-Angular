import { Component, inject, signal, ChangeDetectionStrategy } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';
import { EventView } from '../../../models/event/event-view';
import { EventService } from '../../../services/event.service';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-show-all',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './show-all.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './show-all.css',
})
export class ShowAll {
  //events = signal<EventView[]>([]);

  successMessage = signal('');
  errorMessage = signal('');

  private eventService = inject(EventService);
  private authService = inject(AuthService);

  eventsResource = this.eventService.getAllEvents<EventView>();

  isAuthenticated(): boolean {
    return this.authService.isAuthenticated();
  }

  deleteEvent(id: string): void {
    this.eventService.deleteEvent(id).subscribe({
      next: () => {
        this.eventsResource.update((events) => events?.filter((event) => event.id !== id) ?? []);
        this.successMessage.set('Event deleted successfully.');
        this.errorMessage.set('');
      },
      error: (error: HttpErrorResponse) => {
        this.errorMessage.set(error.error?.message || 'Could not delete event.');
        this.successMessage.set('');
        console.error('Could not delete event.', error);
      },
    });
  }
}
