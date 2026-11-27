# Web Design Learning Space — Rukaya Mohamed

A lightweight HTML/CSS/Vanilla JavaScript learning portal with a secure, separate Admin Portal and a minimal Node.js backend for shared course content.

## Run locally

Requirements: Node.js 18 or newer.

```bash
node server.js
```

Then open:
- Student Portal: `http://127.0.0.1:3000/`
- Admin Portal: `http://127.0.0.1:3000/admin.html`

On the first Admin visit, create the initial administrator account. Setup is available only once; subsequent registration is blocked. Use a unique password of at least 12 characters. Passwords are salted and hashed with Node's `scrypt` and never stored as plaintext.


## Admin Portal features

- Server-side Admin login and protected write operations.
- Initial one-time Admin setup.
- Overview with real counts.
- CRUD for modules, sessions, tasks, code examples, resources, and schedule entries.
- Session topic block editing for explanations and code.
- Task requirements editing as separate lines.
- Draft / published / archived status for course content.
- Preview, duplicate, publish/unpublish, and delete controls where supported.
- Student portal preview link.
- Shared JSON content store (`cms-data.json`) that is served to students as published content only.


## Student Portal

Existing student-facing navigation, search, course examples, progress, task completion, notifications, theme, and profile behavior are preserved. When served by this backend, published CMS content is loaded from the shared content API. Without the server, the original static sample curriculum remains usable.


## Data and security notes

- Admin authentication is server-enforced; content writes require a bearer token issued after password verification.
- The server stores the Admin password hash and salt, not the password.
- Admin sessions are held in server memory and expire after 12 hours or when the server restarts.
- Drafts and archived content are not included in the public student API.
- Shared content is stored in `cms-data.json`. Back it up before making major edits.
- This is a lightweight self-hosted backend, not a production-hardening claim. For public deployment, use HTTPS behind a reverse proxy, rate-limit login/setup endpoints, set host/firewall restrictions, monitor server logs, and back up the data file regularly. Do not expose the server directly to the internet without those measures.
- Admin access is not a link shown in the Student Portal; use `/admin.html` directly.

## Tests

```bash
node --check server.js
node --check admin.js
node --check app.js
node --check course-data.js
node tests/logic.test.cjs
```

The dependency-free simulated-DOM test covers the existing student-side logic. It does not replace real-browser testing of visual rendering, responsive behavior, authentication flow, clipboard behavior, or cross-device hosting.
