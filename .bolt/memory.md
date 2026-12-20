# Project memory

## Product intent & audience

- Angular app: "GearRental" — equipment rental storefront (catalog, categories, product detail, bookings).
- Users may be EN / RU / KK speaking; the audience spans English, Russian, and Kazakh locales.
- App talks to an existing backend; frontend must not alter backend endpoints, entity names, or API contracts.

## Brand personality & voice

- Rental/e-commerce tone: practical, clear, transactional (availability badges, prices, booking statuses).
- Brand name appears in header; nav labels kept short and action-oriented.

## Visual design & UX direction

- Existing shared header component includes brand, nav links, auth labels (login/register/logout), and now a pill-style EN / RU / KK language toggle.
- Language toggle: three buttons, `aria-pressed` attribute, active-language highlighting.
- Pattern to keep: UI text via a standalone `t` translate pipe with structured keys (`nav`, `common`, `equipment`, `category`, `booking` groups).
- Status badges in bookings: pending / confirmed / cancelled, localized.
- Interactions: language switching must be reload-free (signals-driven reactivity).

## Decisions, constraints & rationale

- Custom lightweight i18n (translations file + signal-based service + standalone pipe) instead of a framework i18n lib — chosen for zero-reload switching and minimal scope.
- Language persisted in `localStorage` under `gearrental_lang`; first visit detects browser language; service updates `document.documentElement.lang`.
- Hard constraints from user: do NOT modify `docker-compose.yml`, `nginx/nginx.conf`, or backend endpoints; keep changes strictly scoped to i18n (no refactoring unrelated services, guards, routing).
- Component templates use a getter pattern for signal access in templates (signals aren't auto-unwrapped); components with that pattern don't need the pipe imported — avoid unused pipe imports.
- Translations cover nav, common, equipment, category, and booking groups; backend field names unchanged (status values stored as-is, only display is localized).
- Build verified passing after implementation; dependency install was needed to validate.

## Open questions & assumptions

- Language preference is per-browser/per-device (localStorage); no account-level preference sync — assumed acceptable.
- Full translation coverage beyond the five defined groups (any other views/strings) not yet audited.
- Whether Kazakh translations should later be reviewed by a native speaker is unresolved.
- RTL is not a concern for the supported languages.