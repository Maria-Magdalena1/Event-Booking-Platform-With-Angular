import { Component, computed, inject, signal, ChangeDetectionStrategy } from '@angular/core';
import { RouterLink, ActivatedRoute } from '@angular/router';
import { DatePipe } from '@angular/common';

import { EventDetails } from '../../../models/event/event-details';
import { EventService } from '../../../services/event.service';

@Component({
  selector: 'app-details',
  standalone: true,
  imports: [RouterLink, DatePipe],
  templateUrl: './details.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: '../../../shared/event-form.css',
})
export class Details {
  private eventService = inject(EventService);
  private route = inject(ActivatedRoute);

  private eventId = signal<string | undefined>(this.route.snapshot.paramMap.get('id') ?? undefined);

  eventResource = this.eventService.getEventById<EventDetails>(this.eventId);

  event = computed(() => this.eventResource.value() ?? null);
}
