import {
  Component,
  OnInit,
  signal,
  inject,
  computed,
  ChangeDetectionStrategy,
} from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';

import { BookingService } from '../../../services/booking.service';
import { BookingConfirmation } from '../../../models/booking/booking-confirmation';

@Component({
  selector: 'app-status',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './status.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './status.css',
})
export class Status implements OnInit {
  private route = inject(ActivatedRoute);
  private bookingService = inject(BookingService);

  private bookingId = signal<string | undefined>(undefined);

  bookingResource = this.bookingService.getBookingConfirmation(this.bookingId);

  booking = computed<BookingConfirmation | null>(
    () => this.bookingResource.value()?.booking ?? null,
  );

  message = computed(() => this.bookingResource.value()?.message ?? '');

  pdfFileName = computed(() => this.bookingResource.value()?.pdfFileName ?? '');

  googleCalendarLink = computed(() => this.bookingResource.value()?.googleCalendarLink ?? '');

  errorMessage = computed(() => {
    const error = this.bookingResource.error();

    if (error) {
      return 'Could not load booking details.';
    }

    return '';
  });

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');

    if (id) {
      this.bookingId.set(id);
    }
  }
}
