import {
  Component,
  OnInit,
  signal,
  inject,
  computed,
  ChangeDetectionStrategy,
} from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { Booking } from '../../../models/booking/booking';
import { BookingService } from '../../../services/booking.service';

@Component({
  selector: 'app-confirmation',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './confirmation.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './confirmation.css',
})
export class Confirmation implements OnInit {
  private route = inject(ActivatedRoute);
  private bookingService = inject(BookingService);

  private bookingId = signal<string | undefined>(undefined);

  bookingResource = this.bookingService.getBookingById(this.bookingId);

  booking = computed<Booking | null>(() => this.bookingResource.value() ?? null);

  errorMessage = signal('');
  isProcessing = signal(false);

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');

    if (id) {
      this.bookingId.set(id);
    } else {
      this.errorMessage.set('Invalid booking ID.');
    }
  }

  async confirmBooking(): Promise<void> {
    await this.updateBookingStatus('confirm');
  }

  async cancelBooking(): Promise<void> {
    await this.updateBookingStatus('cancel');
  }

  private async updateBookingStatus(action: 'confirm' | 'cancel'): Promise<void> {
    this.errorMessage.set('');
    this.isProcessing.set(true);
    try {
      const updatedBooking =
        action === 'confirm'
          ? await firstValueFrom(this.bookingService.confirmBooking(this.bookingId()!))
          : await firstValueFrom(this.bookingService.cancelBooking(this.bookingId()!));

      this.bookingResource.update(() => updatedBooking);
    } catch (error) {
      console.error(`Could not ${action} booking:`, error);

      const message =
        error instanceof HttpErrorResponse
          ? error.error?.message || `Could not ${action} booking.`
          : `Could not ${action} booking.`;

      this.errorMessage.set(message);
    } finally {
      this.isProcessing.set(false);
    }
  }
}
