# Project memory

## Product intent & audience

- Angular app: "GearRental" — equipment rental storefront (catalog, categories, product detail, bookings, search).
- Users may be EN / RU / KK speaking; the audience spans English, Russian, and Kazakh locales.
- App talks to an existing PostgreSQL/DRF backend; frontend must not alter backend endpoints, entity names, or API contracts. Seeded data includes equipment titles and category names served in English via API payloads.

## Brand personality & voice

- Rental/e-commerce tone: practical, clear, transactional (availability badges, prices, booking statuses).
- Brand name appears in header; nav labels kept short and action-oriented.
- Kazakh copy should use proper Kazakh terminology, not Russian borrowings (e.g., "тәулік" for per-day, not "күн").

## Visual design & UX direction

- Shared header component includes brand, nav links, auth labels (login/register/logout), a pill-style EN / RU / KK language toggle (`aria-pressed`, active highlighting), and a debounced search input (visible on larger screens).
- Pattern: static UI text via standalone `t` translate pipe with structured keys (`nav`, `common`, `equipment`, `category`, `booking`, `search` groups); dynamic backend-derived strings via i18n service display helpers.
- Status badges in bookings: pending / confirmed / cancelled, localized.
- Interactions: language switching must be reload-free (signals-driven reactivity); search input debounces ~300ms.
- Dedicated `/search?q=` results view with grouped sections (equipment / categories / bookings), localized empty states for blank and no-match queries.
- Global font stack includes Segoe UI and Noto Sans fallbacks so Cyrillic + Kazakh-specific glyphs (ә, ғ, қ, ң, ө, ұ, ү, һ, і) render consistently.

## Decisions, constraints & rationale

- Custom lightweight i18n (translations file + signal-based service + standalone pipe) instead of a framework i18n lib — chosen for zero-reload switching and minimal scope.
- Language persisted in `localStorage` under `gearrental_lang`; first visit detects browser language; service updates `document.documentElement.lang`.
- Hard constraints from user: do NOT modify `docker-compose.yml`, `nginx/nginx.conf`, existing i18n files, or backend endpoints/migrations; keep changes scoped — no refactoring unrelated services, guards, routing.
- Two-layer localization: static UI strings via translate pipe; dynamic backend values via display helpers `categoryName()` and `equipmentTitle()` on the i18n service. Helpers live in a companion display-names map file (case-insensitive match on trimmed name, includes category slugs/variants like `grip`, `lighting`, `cameras`, `audio`), and fall back to the raw API value when unmapped — brand/model names (e.g., "Sony Alpha A7 IV") intentionally stay untranslated.
- Raw `item.name` / `item.category_detail.name` remain untouched for API calls, search queries, and bookings — only display is localized.
- Components expose the i18n service publicly (templates can't access `private` members); templates use a getter pattern for signal access and don't need the pipe imported there — avoid unused pipe imports.
- Kazakh per-day label uses "/ тәулік" (with matching day-count wording in the price summary).
- Search backend: `GET /api/search/?q=` in `backend/core/urls.py`. Bookings permission-scoped: staff see all, authenticated non-staff see own only, anonymous get empty list. Blank/whitespace `q` returns empty structured result, no 500. Response shape: `{ query, equipment, categories, bookings }`, reuses existing serializers.
- Multilingual search fix (scoped to backend search view only): DB stores English-only text, so RU/KK queries are expanded via a small synonym map in the search logic ("камера"/"камералар" → camera(s), "жарық"/"жарықтандыру" → lighting, "дрондар" → drones, plus lens/audio/microphone/triprod/recorder/slider terms). Expanded terms + original query matched against names, descriptions, category names, slugs, booking statuses. Query and all fields normalized identically (`.toLocaleLowerCase().normalize('NFC').trim()`); ASCII-only regex filters removed. API contract unchanged (responses stay English).
- Build verified passing; pre-existing style-size warnings are known and ignorable. Live endpoint not exercised against a running Docker stack — verified via Django compile + logic tests against seeded data + Angular build only.

## Open questions & assumptions

- Language preference is per-browser/per-device (localStorage); no account-level preference sync — assumed acceptable.
- Search synonym map covers common RU/KK terms but not full vocabulary; unmapped RU/KK queries still won't match English-only data — may need expansion as new terms appear.
- Full translation coverage beyond the defined groups not yet audited; native-speaker review of Kazakh unresolved.
- Display-name maps are manual and cover only known seeded categories/equipment; newly seeded backend items fall back to raw names until extended.
- Search UX on small screens: navbar search input hidden on mobile — no mobile search entry point yet.
- Frontend permission behavior for booking search results (e.g., hiding section for anonymous users) not yet explicitly designed; backend scopes correctly.