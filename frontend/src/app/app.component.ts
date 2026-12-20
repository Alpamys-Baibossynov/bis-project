import { Component, inject, signal } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from './core/services/auth.service';
import { I18nService } from './core/i18n/i18n.service';
import { TranslatePipe } from './core/i18n/translate.pipe';
import { Lang, SUPPORTED_LANGS } from './core/i18n/translations';

const LANG_LABELS: Record<Lang, string> = {
  en: 'EN',
  ru: 'RU',
  kk: 'KZ',
};

const SEARCH_DEBOUNCE_MS = 300;

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive, CommonModule, TranslatePipe],
  styleUrls: ['./app.component.css'],
  template: `
    <header class="app-header">
      <div class="container">
        <div class="nav-bar">
          <a routerLink="/catalog" class="nav-logo">{{ t.common.brand }}</a>
          <nav class="nav-links">
            <a routerLink="/catalog" routerLinkActive="active" class="nav-link">{{ t.nav.shop }}</a>
            @if (authService.isAuthenticated()) {
              <a routerLink="/bookings" routerLinkActive="active" class="nav-link">{{ t.nav.bookings }}</a>
            }
          </nav>
          <div class="nav-actions">
            <form class="nav-search" (submit)="submitSearch($event)">
              <input
                type="search"
                class="nav-search-input"
                [placeholder]="t.search.placeholder"
                [value]="searchQuery()"
                (input)="onSearchInput($event)"
                [attr.aria-label]="t.search.placeholder" />
            </form>
            <div class="lang-toggle" role="group" aria-label="Language">
              @for (lang of supportedLangs; track lang) {
                <button
                  type="button"
                  class="lang-btn"
                  [class.active]="i18n.lang() === lang"
                  [attr.aria-pressed]="i18n.lang() === lang"
                  (click)="setLang(lang)">
                  {{ langLabels[lang] }}
                </button>
              }
            </div>
            @if (authService.isAuthenticated()) {
              <button (click)="logout()" class="nav-btn">{{ t.nav.logout }}</button>
            } @else {
              <a routerLink="/login" class="nav-btn">{{ t.nav.login }}</a>
              <a routerLink="/register" class="nav-btn">{{ t.nav.register }}</a>
            }
          </div>
        </div>
      </div>
    </header>
    <router-outlet />
  `,
})
export class AppComponent {
  constructor(public authService: AuthService, public i18n: I18nService, private readonly router: Router) {}

  readonly supportedLangs = SUPPORTED_LANGS;
  readonly langLabels = LANG_LABELS;
  readonly searchQuery = signal('');

  private debounceHandle: ReturnType<typeof setTimeout> | null = null;

  get t() { return this.i18n.t(); }

  setLang(lang: Lang): void { this.i18n.setLang(lang); }

  onSearchInput(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.searchQuery.set(value);
    if (this.debounceHandle) clearTimeout(this.debounceHandle);
    this.debounceHandle = setTimeout(() => {
      const q = this.searchQuery().trim();
      if (q) this.router.navigate(['/search'], { queryParams: { q } });
    }, SEARCH_DEBOUNCE_MS);
  }

  submitSearch(event: Event): void {
    event.preventDefault();
    if (this.debounceHandle) clearTimeout(this.debounceHandle);
    const q = this.searchQuery().trim();
    if (q) this.router.navigate(['/search'], { queryParams: { q } });
  }

  logout(): void { this.authService.logout(); }
}
