import { Injectable, signal, computed } from '@angular/core';
import { Lang, SUPPORTED_LANGS, LANG_STORAGE_KEY, TRANSLATIONS, TranslationSchema } from './translations';
import { CATEGORY_DISPLAY, EQUIPMENT_DISPLAY } from './display-names';

@Injectable({ providedIn: 'root' })
export class I18nService {
  private readonly langSignal = signal<Lang>(this.initialLang());

  readonly lang = this.langSignal.asReadonly();
  readonly t = computed<TranslationSchema>(() => TRANSLATIONS[this.langSignal()]);

  constructor() {
    document.documentElement.lang = this.langSignal();
  }

  setLang(lang: Lang): void {
    if (!SUPPORTED_LANGS.includes(lang) || lang === this.langSignal()) return;
    this.langSignal.set(lang);
    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // localStorage unavailable (private mode etc.) — language still applies for the session
    }
    document.documentElement.lang = lang;
  }

  category(slug: string): string {
    const categories = this.t().category as Record<string, string>;
    return categories[slug] ?? slug;
  }

  categoryName(name?: string | null): string {
    if (!name) return '';
    return this.lookup(CATEGORY_DISPLAY, name);
  }

  equipmentTitle(name?: string | null): string {
    if (!name) return '';
    return this.lookup(EQUIPMENT_DISPLAY, name);
  }

  private lookup(map: Record<string, Record<Lang, string>>, raw: string): string {
    const entry = map[raw.trim().toLowerCase()];
    if (!entry) return raw;
    return entry[this.langSignal()];
  }

  private initialLang(): Lang {
    try {
      const stored = localStorage.getItem(LANG_STORAGE_KEY) as Lang | null;
      if (stored && SUPPORTED_LANGS.includes(stored)) return stored;
    } catch {
      // localStorage unavailable
    }
    const browser = (typeof navigator !== 'undefined' ? navigator.language : 'en').slice(0, 2).toLowerCase();
    return SUPPORTED_LANGS.includes(browser as Lang) ? (browser as Lang) : 'en';
  }
}
