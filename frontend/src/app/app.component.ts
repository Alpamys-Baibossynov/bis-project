import { Component, inject } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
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
  constructor(public authService: AuthService, public i18n: I18nService) {}

  readonly supportedLangs = SUPPORTED_LANGS;
  readonly langLabels = LANG_LABELS;

  get t() { return this.i18n.t(); }

  setLang(lang: Lang): void { this.i18n.setLang(lang); }
  logout(): void { this.authService.logout(); }
}
