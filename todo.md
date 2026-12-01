# IM Solutions Co. Homepage — TODO

Decisions so far:

- React + TypeScript + Vite + Mantine. Icons come from @tabler/icons-react; the logo and favicon are self-made.
- 繁體中文 + English toggle (i18n). Contact info is placeholder text for now.
- 2–3 pages, hosted as a GitHub Pages project page (user.github.io/repo).
- No cookies, cookie banner or Privacy Policy for now. If a cookie is needed later, add the consent banner and Privacy Policy at that time.

Rules (from ai.md): no images or styles copied from the web, no tracking, no forms or storage of user data, a professional and low-colour style, no guessing.

## Setup & Cleanup

1 Remove Vite template demo content (App.tsx demo, hero.png, react.svg, vite.svg, public/icons.svg, App.css, index.css) [x]
2 Install Mantine (`@mantine/core`, `@mantine/hooks`) + PostCSS setup (`postcss-preset-mantine`, `postcss-simple-vars`) [x]
3 Install `@tabler/icons-react` [x]
4 Wrap app in `MantineProvider`, import `@mantine/core/styles.css` [x]
5 Replace README.md with project README (purpose, dev/build/deploy commands, rules) [x]
6 Set `<title>`, `lang`, meta description in index.html [x]
7 Set Vite `base` to `./` (relative, works for any repo name on GitHub Pages project page) [x]
8 Add hash router (`react-router` HashRouter) so page refresh works on GitHub Pages [x]

## i18n

9 Create i18n structure: `src/i18n/zh-TW.ts`, `src/i18n/en.ts` with typed shared keys [x]
10 Create language context/hook (`useI18n`) — state in memory only, no cookie/localStorage [x]
11 Detect initial language from `navigator.language` (no storage), default 繁體中文 [x]
12 Add language toggle (Mantine `SegmentedControl` 中 / EN) in header [x]
13 Update `<html lang>` and document title when language changes [x]
14 Put all visible text (nav, services, about, contact placeholders, footer) into i18n files — no hard-coded strings [x]

## Theme (Mantine, professional, few colors)

15 Create Mantine theme: 1 primary color, neutral grays, radius, spacing, headings [x]
16 Use system font stack in theme (no Google Fonts / external font requests) [x]
17 Disable Mantine color-scheme persistence (default uses localStorage) — use fixed light scheme or in-memory manager [x]
18 Design and draw self-made SVG logo / wordmark "IM Solutions" [x]
19 Draw self-made favicon.svg from the logo [x]
20 Pick 6 Tabler icons, one per service [x]

## Layout Components

21 `AppShell` with header: logo, nav links (Home / Services / Contact), language toggle [x]
22 Mobile nav (`Burger` + `Drawer`) [x]
23 Footer: company name, © year, links to the pages [x]
24 Scroll-to-top on route change [x]

## Page 1 — Home (首頁)

25 Hero section: company name, one-line tagline, CTA button to Contact page [x]
26 Services overview: 6 Mantine `Card`s in `SimpleGrid`, linking to Services page [x]
27 About section on Home — placeholder text 「公司介紹（待提供）」 until Q3 is answered [x]

## Page 2 — Services (服務項目)

28 Service: 接專案 (Project Contracting) — title, icon, description [x]
29 Service: 人力派遣 (Staff Augmentation) — title, icon, description [x]
30 Service: 架構顧問 (Architecture Consulting) — title, icon, description [x]
31 Service: 雲端服務顧問 (Cloud Consulting) — title, icon, description [x]
32 Service: 軟體應用程式顧問 (Software Application Consulting) — title, icon, description [x]
33 Service: 系統應用程式顧問 (System Application Consulting) — title, icon, description [x]

## Page 3 — Contact (聯絡我們)

34 Contact page with placeholders: email (mailto), phone (tel), address (text only) — all via i18n keys [x]
35 No form, no embedded map, no third-party widgets [x]

## Privacy Checks

36 Verify no cookies, localStorage, sessionStorage, or analytics in code (incl. Mantine defaults) [x]
37 Verify no external requests (fonts, images, CDNs) in built output [x]
38 Verify every image in repo is self-made or a Tabler icon (no template leftovers) [x]

## Quality

39 Accessibility: alt text, aria-labels, keyboard nav, color contrast check [x]
40 Responsive check: mobile / tablet / desktop [x]
41 `npm run lint` and `npm run build` pass with no errors [x]
42 404 handling (hash router fallback route → Home) [x]

## Deployment

43 Add GitHub Actions workflow to build and deploy to GitHub Pages [x]
44 Init git repo, push to GitHub, enable Pages (source: GitHub Actions) (skipped — waiting for GitHub account) [ ]
45 Verify live site: routes, language toggle, assets load under `/<repo-name>/` (skipped — waiting for GitHub account) [ ]

## Later (only when needed)

46 Cookie consent banner — only if a cookie is introduced (skipped — not needed now) [ ]
47 Privacy Policy page (繁中 + EN) — together with cookie consent (skipped — not needed now) [ ]

## Information Needed (your input)

### Q1 GitHub (for tasks 44–45)

Q1.1 GitHub account created [ ]
Q1.2 Repo name [ ]

### Q2 Contact info (Contact page — currently placeholders)

Q2.1 Email address — sales@IMSolutions-Co.com [x]
Q2.2 Phone number [ ]
Q2.3 Full address (繁中 + English) [ ]
Q2.4 Other channels (LINE ID, etc.) — needed or not? [ ]

### Q3 Company About (Home → 關於我們)

Q3.1 Founding year — 2026 [x]
Q3.2 Location — 桃園 (Taoyuan) [x]
Q3.3 Short introduction — drafted by Claude (繁中 + EN), please review [x]

### Q4 Brand

Q4.1 Primary brand color — currently navy #1f4580; keep or change? [ ]
Q4.2 Existing company logo? — currently self-made "IM" mark; keep or replace? [ ]

### Q5 Company name

Q5.1 Confirm English name exactly "IM Solutions Co." [x]
Q5.2 Chinese company name — 黃轅資訊有限公司 [x]

### Q6 Review text drafted by Claude (src/i18n/zh-TW.ts, src/i18n/en.ts)

Q6.1 Home headline + subtitle [x]
Q6.2 Six service summaries + key points [x]
Q6.3 Services page intro + Contact page intro [x]
Q6.4 English service names (e.g. 人力派遣 → "Staff Augmentation") [x]

### Q7 Legal

Q7.1 人力派遣 — confirm company registration covers 人力派遣業 (營業項目) [x]
