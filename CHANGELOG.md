# Changelog

All notable changes to `sanity-plugin-all-in-one-accessibility`, newest first. Dates are the npm release dates.

## 1.2.0 (2026-12-31)

- **Sanity Studio v7:** The plugin now installs and runs on Studio v7. Studio v4, v5 and v6 are still supported.
- **Setting up a new website:** The tool now shows the details it sends (website, name and email) and registers the website only after you click **Set up free widget**. Before, this happened as soon as the tool opened.
- **Save Changes:** When the server reports an error, you now see that error instead of "Settings saved successfully!".
- **Changes made while saving:** Anything you change while a save is running now stays marked as unsaved, so it isn't lost.
- **Icon size of a new website:** The page now selects **Medium** (65 px), the size the website really shows until you save another one. Before, it selected **Default** (55 px).
- **README:** Corrected the supported versions and language names, and added descriptions to the screenshots.
- **Changelog:** Moved from the README to `CHANGELOG.md`, with all earlier versions added. It now ships in the npm package.

## 1.1.7 (2026-12-05)

- **EU detection:** When ipapi.co can't answer (for example a 403 bot check, a 429 rate limit, a network error or a timeout), your computer's time zone now decides whether you are in the EU. Before, such websites were always registered as outside the EU.
- **Settings controls:** The "Set an exact position in pixels" and "Set an exact size in pixels" checkboxes, the widget size radio buttons, the Horizontal / Vertical dropdown arrows and the color picker are visible again, in light and dark mode. Newer Sanity UI versions reset these controls in the whole Studio, which had hidden them.
- **Exact icon size:** Turning on "Set an exact size in pixels" now moves a saved size outside 24 - 150 px to the nearest permitted size (for example, 20 px starts at 24 px). An empty size still starts from the selected preset size.
- **Feature count:** The free plan banner and the locked tabs now say 100+ features, the same as the expired plan texts and the README.

## 1.1.6 (2026-12-03)

- **Renew Plan:** Expired paid plans now show **Renew Plan** buttons that open your dashboard.
- **Icon sizes:** Each preset shows its size in pixels, and an empty exact size starts from the selected preset.
- **Accessibility Score:** Alt text and page counts now match the dashboard.

## 1.1.5 (2026-12-02)

- **Expired paid plans:** The page now says when a paid plan has expired.
- **Dashboard button:** The sign-in link is requested only when you click the button.

## 1.1.4 (2026-11-30)

- **Exact position:** A position of 0 px from the left or top now stays left or top after a reload.

## 1.1.3 (2026-11-24)

- **Permitted values:** An exact position can be 0 to 500 px (before: 0 to 250 px), and an exact icon size 24 to 150 px (before: 20 to 150 px).

## 1.1.2 (2026-11-23)

- Removed unused image files.

## 1.1.0 (2026-11-19)

- **New settings page:** Appearance Design, Paid Features and Accessibility Score tabs, in light and dark mode.
- **Supported versions:** Added Sanity Studio v5 and v6, and React 19.

## 1.0.8 (2026-07-04)

- Updated the Sanity packages and the README.

## 1.0.7 (2025-11-04)

- Updated the README.

## 1.0.6 (2025-07-30)

- **Supported versions:** Moved from Sanity Studio v3 to v4.
- Updated the API calls of the settings page.

## 1.0.1 to 1.0.5 (2025-03-06 to 2025-07-04)

- Updated the README.

## 1.0.0 (2025-03-05)

- First release.
