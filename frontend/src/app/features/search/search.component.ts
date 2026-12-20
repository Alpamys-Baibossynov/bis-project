import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { SearchService } from '../../core/services/search.service';
import { I18nService } from '../../core/i18n/i18n.service';
import { TranslatePipe } from '../../core/i18n/translate.pipe';
import { SearchResult } from '../../core/interfaces/search.interface';

@Component({
  selector: 'app-search',
  standalone: true,
  imports: [CommonModule, RouterLink, TranslatePipe],
  template: `
    <div class="page">
      <div class="container">
        <div class="page-header">
          <p class="label">{{ t.common.brand }}</p>
          <h1 class="page-title">
            {{ t.search.resultsFor }}<span class="query-text">&ldquo;{{ query }}&rdquo;</span>
          </h1>
        </div>

        <div class="page-body">
          @if (loading) {
            <div class="skeleton-rows">
              @for (i of [1, 2, 3]; track i) {
                <div class="skeleton-row"></div>
              }
            </div>
          }

          @if (error) {
            <div class="error-state">{{ error }}</div>
          }

          @if (!loading && !error && result) {
            @if (isEmpty()) {
              <div class="empty-state">
                <p class="empty-label">{{ t.search.noResults }}</p>
              </div>
            } @else {
              @if (result.equipment.length > 0) {
                <section class="result-group">
                  <h2 class="group-title">{{ t.search.equipmentGroup }} ({{ result.equipment.length }})</h2>
                  <div class="result-list">
                    @for (item of result.equipment; track item.id) {
                      <a routerLink="/equipment/{{ item.id }}" class="result-row">
                        <span class="result-name">{{ i18n.equipmentTitle(item.name) }}</span>
                        <span class="result-meta">{{ i18n.categoryName(item.category_detail?.name) }}</span>
                      </a>
                    }
                  </div>
                </section>
              }

              @if (result.categories.length > 0) {
                <section class="result-group">
                  <h2 class="group-title">{{ t.search.categoriesGroup }} ({{ result.categories.length }})</h2>
                  <div class="result-list">
                    @for (cat of result.categories; track cat.id) {
                      <a routerLink="/catalog" [queryParams]="{ category: cat.slug }" class="result-row">
                        <span class="result-name">{{ i18n.categoryName(cat.name) }}</span>
                        <span class="result-meta">{{ cat.description }}</span>
                      </a>
                    }
                  </div>
                </section>
              }

              @if (result.bookings.length > 0) {
                <section class="result-group">
                  <h2 class="group-title">{{ t.search.bookingsGroup }} ({{ result.bookings.length }})</h2>
                  <div class="result-list">
                    @for (booking of result.bookings; track booking.id) {
                      <a routerLink="/bookings" class="result-row">
                        <span class="result-name">{{ i18n.equipmentTitle(booking.equipment_name) }}</span>
                        <span class="result-meta">{{ booking.start_date }} → {{ booking.end_date }}</span>
                      </a>
                    }
                  </div>
                </section>
              }
            }
          }
        </div>
      </div>
    </div>
  `,
  styles: `
    .query-text { color: #9ca3af; }
    .result-group { margin-bottom: 2rem; }
    .group-title {
      font-size: 0.75rem;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      color: #9ca3af;
      margin-bottom: 0.75rem;
      font-weight: 500;
    }
    .result-list { display: flex; flex-direction: column; }
    .result-row {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      gap: 1rem;
      padding: 0.875rem 0;
      border-bottom: 1px solid #f3f4f6;
      transition: color 0.15s;
    }
    .result-row:hover .result-name { color: #6b7280; }
    .result-name { font-size: 0.875rem; color: #0a0a0a; }
    .result-meta {
      font-size: 0.6875rem;
      letter-spacing: 0.06em;
      text-transform: uppercase;
      color: #9ca3af;
      text-align: right;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .skeleton-rows, .skeleton-row { display: block; }
    .skeleton-row {
      height: 3rem;
      background: #f3f4f6;
      animation: pulse 2s ease-in-out infinite;
      margin-bottom: 0.5rem;
    }
  `,
})
export class SearchComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly searchService = inject(SearchService);
  readonly i18n = inject(I18nService);

  query = '';
  result: SearchResult | null = null;
  loading = false;
  error = '';

  get t() { return this.i18n.t(); }

  ngOnInit(): void {
    this.route.queryParamMap.subscribe((params) => {
      this.query = params.get('q') ?? '';
      if (this.query) this.runSearch();
      else { this.result = null; this.loading = false; }
    });
  }

  isEmpty(): boolean {
    return !!this.result
      && this.result.equipment.length === 0
      && this.result.categories.length === 0
      && this.result.bookings.length === 0;
  }

  private runSearch(): void {
    this.loading = true;
    this.error = '';
    this.searchService.search(this.query).subscribe({
      next: (data) => { this.result = data; this.loading = false; },
      error: () => { this.error = this.i18n.t().search.loadError; this.loading = false; },
    });
  }
}
