import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { BookingService } from '../../core/services/booking.service';
import { Booking } from '../../core/interfaces/booking.interface';
import { I18nService } from '../../core/i18n/i18n.service';
import { BookingStatus } from '../../core/interfaces/booking.interface';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-bookings',
  standalone: true,
  imports: [CommonModule, RouterLink],
  styleUrls: ['./bookings.component.css'],
  template: `
    <div class="page">
      <div class="container">
        <div class="page-header">
          <p class="label">{{ t.booking.account }}</p>
          <h1 class="page-title">{{ t.booking.myBookings }}</h1>
        </div>

        <div class="page-body">
          @if (loading) {
            <div class="skeleton-rows">
              @for (i of [1,2,3,4]; track i) {
                <div class="skeleton-row"></div>
              }
            </div>
          }

          @if (error) {
            <div class="error-state">{{ error }}</div>
          }

          @if (!loading && !error) {
            @if (bookings.length === 0) {
              <div class="empty-state">
                <p class="empty-label">{{ t.booking.noBookings }}</p>
                <a routerLink="/catalog" class="browse-link">{{ t.booking.browseEquipment }}</a>
              </div>
            } @else {
              <table class="bookings-table">
                <thead>
                  <tr>
                    <th class="th th-num">#</th>
                    <th class="th">{{ t.booking.equipment }}</th>
                    <th class="th th-hide-md">{{ t.booking.period }}</th>
                    <th class="th th-hide-sm">{{ t.booking.total }}</th>
                    <th class="th">{{ t.booking.status }}</th>
                    @if (isStaff) { <th class="th">{{ t.booking.requestedBy }}</th> }
                    <th class="th th-right"></th>
                  </tr>
                </thead>
                <tbody>
                  @for (booking of bookings; track booking.id; let i = $index) {
                    <tr class="tr">
                      <td class="td td-num">{{ i + 1 }}</td>
                      <td class="td">
                        <div class="equipment-cell">
                          @if (booking.equipment_image) {
                            <img [src]="booking.equipment_image" [alt]="i18n.equipmentTitle(booking.equipment_name)" class="equipment-thumb" />
                          } @else {
                            <div class="equipment-thumb-empty"></div>
                          }
                          <span class="equipment-name">{{ i18n.equipmentTitle(booking.equipment_name) }}</span>
                        </div>
                      </td>
                      <td class="td td-hide-md">
                        <span class="period">
                          {{ booking.start_date }}
                          <span class="period-sep">→</span>
                          {{ booking.end_date }}
                        </span>
                      </td>
                      <td class="td td-hide-sm">
                        <span class="total-price">₸{{ booking.total_price | number:'1.0-0' }}</span>
                      </td>
                      <td class="td">
                        <span [class]="statusClass(booking.status)">{{ statusLabel(booking.status) }}</span>
                      </td>
                      @if (isStaff) {
                        <td class="td">
                          <span>{{ booking.user.full_name || booking.user.username }}</span>
                        </td>
                      }
                      <td class="td td-right">
                        @if (isStaff && booking.status === 'pending') {
                          <button (click)="confirmBooking(booking)"
                                  [disabled]="confirmingId === booking.id"
                                  class="cancel-btn">
                            {{ confirmingId === booking.id ? t.booking.confirming : t.booking.confirm }}
                          </button>
                        } @else if (!isStaff && booking.status !== 'cancelled') {
                          <button (click)="cancelBooking(booking)"
                                  [disabled]="cancellingId === booking.id"
                                  class="cancel-btn">
                            {{ cancellingId === booking.id ? t.common.cancelling : t.common.cancel }}
                          </button>
                        }
                      </td>
                    </tr>
                  }
                </tbody>
              </table>

              @if (cancelError) {
                <p class="cancel-error">{{ cancelError }}</p>
              }
              @if (confirmError) {
                <p class="cancel-error">{{ confirmError }}</p>
              }
            }
          }
        </div>
      </div>
    </div>
  `,
})
export class BookingsComponent implements OnInit {
  private readonly bookingService = inject(BookingService);
  private readonly authService = inject(AuthService);
  readonly i18n = inject(I18nService);

  get t() { return this.i18n.t(); }

  statusLabel(status: BookingStatus): string {
    const labels = {
      pending: this.t.booking.statusPending,
      confirmed: this.t.booking.statusConfirmed,
      cancelled: this.t.booking.statusCancelled,
    };
    return labels[status];
  }

  bookings: Booking[] = [];
  loading = false;
  error = '';
  cancellingId: number | null = null;
  cancelError = '';
  isStaff = false;
  confirmingId: number | null = null;
  confirmError = '';

  ngOnInit(): void {
    this.authService.getCurrentUser().subscribe({
      next: (user) => { this.isStaff = user.is_staff; this.loadBookings(); },
      error: () => { this.error = this.i18n.t().booking.loadError; },
    });
  }

  loadBookings(): void {
    this.loading = true;
    this.bookingService.getMyBookings().subscribe({
      next: (data) => { this.bookings = data; this.loading = false; },
      error: () => { this.error = this.i18n.t().booking.loadError; this.loading = false; },
    });
  }

  cancelBooking(booking: Booking): void {
    this.cancellingId = booking.id;
    this.cancelError = '';
    this.bookingService.cancel(booking.id).subscribe({
      next: (updated) => {
        const idx = this.bookings.findIndex(b => b.id === updated.id);
        if (idx !== -1) this.bookings[idx] = updated;
        this.cancellingId = null;
      },
      error: (err) => {
        this.cancelError = err.error?.detail || this.i18n.t().booking.cancelError;
        this.cancellingId = null;
      },
    });
  }

  confirmBooking(booking: Booking): void {
    this.confirmingId = booking.id;
    this.confirmError = '';
    this.bookingService.confirm(booking.id).subscribe({
      next: (updated) => {
        const idx = this.bookings.findIndex(b => b.id === updated.id);
        if (idx !== -1) this.bookings[idx] = updated;
        this.confirmingId = null;
      },
      error: () => {
        this.confirmError = this.i18n.t().booking.confirmError;
        this.confirmingId = null;
      },
    });
  }

  statusClass(status: string): string {
    if (status === 'confirmed') return 'status status-confirmed';
    if (status === 'pending') return 'status status-pending';
    return 'status status-cancelled';
  }
}
