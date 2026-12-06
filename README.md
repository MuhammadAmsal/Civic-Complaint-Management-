# Karachi Awaaz — Local-first working prototype

A front-end civic complaint management system built with HTML, CSS and JavaScript. It now uses browser `localStorage` as a small local database, so the workflow works without Laravel, PHP, MySQL or a server.

## Run the project

1. Extract the ZIP file.
2. Open the `karachi-awaaz` folder.
3. Open `index.html` in Chrome, Edge or Firefox. For the best experience, you can also run a local static server from this folder: `python -m http.server 8000`, then visit `http://localhost:8000`.
4. Use the demo accounts below, or register a new citizen account.

## Demo accounts

| Role | Email | Password |
|---|---|---|
| Citizen | `citizen@karachiawaaz.pk` | `citizen123` |
| Department staff (KWSC) | `department@karachiawaaz.pk` | `dept123` |
| Platform admin | `admin@karachiawaaz.pk` | `admin123` |

New users can register as citizens. Admin can create additional department staff accounts from the **Users and department access** panel.

## Working workflows

### Citizen
- Register and log in.
- Submit a complaint with category, subcategory, area, landmark, description and up to four photos.
- The system routes the complaint using the selected category and generates a unique `KHI-YYYY-000001` tracking ID.
- View personal complaints and notifications in the citizen dashboard.
- Track status history and uploaded evidence using the tracking ID.
- Confirm a resolved complaint or reopen it. Only the citizen who submitted it can confirm/reopen it.

### Department staff
- Department inbox shows complaints routed to the logged-in staff member's department.
- Filter by all, overdue, due soon and on-time complaints.
- Accept, assign, reject with a reason, and resolve complaints.
- An after-resolution photo is required before marking a complaint resolved.
- Status changes are recorded in the complaint timeline and create citizen notifications.

### Admin
- View city-wide complaint totals, open complaints, overdue complaints and resolved complaints.
- View and reassign complaints to a different department.
- Create department staff accounts and inspect registered users.
- Toggle monsoon mode; the setting is remembered in the browser.

### Public dashboard
- Displays aggregate complaint counts and does not show reporter names, emails or phone numbers.

## Local database details

- Storage key: `karachi-awaaz-db-v1`.
- Login session key: `ka-session-v1`.
- All users, complaints, department assignments, photos (compressed before upload), status history, notifications and settings are stored in the browser's local storage.
- Data survives page reloads and browser restarts in the same browser profile.
- Data is not synchronized between devices, browsers or different users' computers. Clearing browser site data removes it. Use the same browser profile for all three demo roles to demonstrate the shared local database.
- Use the **same browser profile** and log out/in to switch roles; opening a private window creates a separate database.

## Important limitations — prototype, not production security

This is a local-storage demonstration, not a secure multi-user production system. Passwords are stored in readable browser storage; anyone with access to the browser profile can inspect or change records. There is no server-side authentication, authorization, backup, email/SMS delivery, real department integration, or cross-device synchronization. A user can modify local data using browser developer tools. Do not use real personal information or deploy this version for public civic reporting.

The original report describes a future Laravel 11 / PHP 8.3 backend, MySQL 8, Laravel Breeze, Spatie roles, Filament, notifications, scheduled escalation and Leaflet/OpenStreetMap. Those remain future backend tasks; this version deliberately keeps the existing HTML/CSS/JavaScript design and uses localStorage as requested.

## Main files

- `index.html`, `report.html`, `track.html`, `login.html`, `citizen.html`, `department.html`, `admin.html`, `transparency.html`: pages.
- `assets/app.js`: existing UI, maps, category selection, theme and language controls.
- `assets/local-db.js`: local database, authentication demo, role workflows and dashboard rendering.
- `assets/style.css`: design system and responsive styling.
- `assets/i18n-ur.js`: English/Urdu dictionary.
