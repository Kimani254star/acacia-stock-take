# Acacia Stock Count - changelog

## 1.5.1 - 17 Dec 2026
- Dashboard: removed repeated information. The Session Health strip now shows status and SKUs counted only (net variance, shrinkage and completion live in their cards). The yellow banner has its own "Sync now" button instead of pointing to the one below. Dropped the repeated footers on Net Variance Units and Net Variance Value, the second "Review Discrepancies" button, and shortened the empty-state messages.
- Work section spacing tightened so rows no longer leave large blank gaps.
- Offline copy bumped to `acx-stockcount-v15`.

## 1.5.0 - 17 Dec 2026
- Dashboard rebuilt as the Stock Take Overview: session health strip, four headline cards with sparklines, Net Variance by Category, Location / Aisle Accuracy, High-Value Variance Alerts, Variance Value by Reason and Session Completion with an insight line.
- Date range filter (last 7/30/90 days, 12 months, all time or custom), alert search (Cmd/Ctrl+K), Export to CSV, and a KES / SKUs switch on the category chart.
- Variance Management: pick a reason for each variance (Shrinkage / Theft, Damaged, Unrecorded Sale, Discount, Receiving Error, Expired, Other). It feeds the reason chart.
- The previous Work cards (Stock from Books, On this phone, open stock takes, Count a warehouse) now sit under the dashboard.
- Offline copy bumped to `acx-stockcount-v14`.

## Unreleased - 16 Dec 2026

### Changed
- Appearance > Font now lists 61 fonts grouped by first letter (A, B, C ... Y) as dropdown headings. Cambria stays the default.
- Google Fonts now only loads the fonts that need it (Inter, Lato, Merriweather, Montserrat, Noto Sans/Serif, Nunito, Open Sans, Playfair Display, Poppins, Quicksand, Roboto, Roboto Mono). The rest use fonts installed on the device.
- Previously saved fonts that are no longer in the list fall back to Cambria.

## 1.1.0 - 18 Nov 2026

### Fixed
- Logo and icons did not load (pages pointed to an `icons/` folder that does not exist). This also made the service worker fail to install, so the app never worked offline. Paths now match the real files.
- Quantities of 1,000 or more: the box showed `1,500`, and editing it read it back as 1.5. Boxes now show plain numbers, and `1,500` is read as 1500.
- Pressing Enter on a name search that matched nothing did nothing. It now shows a message.
- Going online/offline while typing a quantity discarded the number. It is now saved first.
- Two items with the same SKU/name in one stock take shared a single count. Each item is now listed once.
- Counts are also saved when the app goes to the background (`visibilitychange`), not only on `pagehide`.
- A failed sign-in cleared the company and email fields.
- Service worker: error responses were cached, and one missing file broke the whole offline install.

### Added
- Download or share counts as CSV (review screen and Reports). Useful as a backup if a push fails.
- "What's new" screen in the menu, and the version number in the menu.
- Show password on sign-in.
- Quantity box selects its content when tapped.
- Different vibration for a scanned code that is not in the list.
- Clear message when the session has expired.
- Accessibility labels on quantity boxes.
- Content-Security-Policy, X-Frame-Options and a no-JS notice.

### Notes
- `acaciabooks-logo.png` (1.3 MB) is not used anywhere. It can be deleted.
- Deploy: replace all files, then open the app once online so the new service worker (`acx-stockcount-v6`) installs.


## 1.2.0 — 18 Nov 2026

- Added Stock Assessments, Variance Management, Recount Management, Approval Centre, Counting Assignments, Stock Reports and Audit Trail navigation.
- Added section / shelf / rack / bin tagging and section filtering during counts.
- Added alternate barcode / QR codes and unknown scanned-code capture.
- Added batch, expiry, serial-number and item-condition capture.
- Added variance quantity, percentage and cost valuation where the synced Books inventory records expose system quantity and unit cost fields.
- Added company-scoped cloud storage for assignment and audit events, with local offline copies.
- Kept the count-entry screen blind; expected stock quantities are not displayed to counters.
- Approval Centre is a local review tracker only; final approval and inventory posting remain in Acacia Books.


## Version 1.3.0
- Expanded Appearance font choices to 60 font types.
- Replaced the font tile grid with a searchable-friendly native dropdown and a live font preview.
- Cambria is the default font; the selected font is saved on the device and restored on next visit.
- Added Google Fonts loading for web fonts and sensible local fallbacks when offline.

## 1.4.0 - 17 Dec 2026
- New "Stock in Books" screen: every item Books has saved for your company, with quantity, warehouse, category and prices. Read only.
- Stock value in variance now picks up the Books buying price.
- The counting screen still does not show Books quantities.
- Landing page (landing.html) in the style of the Acacia Books one. Signed-out browser visitors see it first.
- Sign-in screen restyled to match Acacia Books (role list and Remember me added).
- Home page rebuilt with the Acacia Books home page styles. Services and other non-product items are left out of counts.
