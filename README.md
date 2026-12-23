# LMJ — Public Information Platform

A multi-page public information and media website for Hon. Olamijuwonlo Ayodeji Alao-Akala.

## Stack
- HTML, CSS and vanilla JavaScript
- Node.js and Express
- Static project media under `assets/images` and `assets/videos`

## Pages
- Home — overview and navigation
- Profile — public profile details with independent source links
- Constituency — Ogbomoso North, Ogbomoso South and Oriire
- Public record — source links and an evidence checklist for updates
- Photos & video — local image gallery and video archive
- Campaign information — kept distinct from public-service information
- Admin placeholder — intentionally inactive until secure authentication and database storage are implemented

## Run locally
Requires Node.js 20 or later.

```powershell
npm install
npm start
```

Then open http://localhost:3000.

For automatic server restart during development:

```powershell
npm run dev
```

If PowerShell blocks npm scripts, use `npm.cmd install` and `npm.cmd start`, or set the current user's execution policy to `RemoteSigned`.

## Media
The Express server serves the repository's root `assets` folder at `/assets`. Videos use `preload="none"` and do not autoplay to avoid consuming data without the visitor's choice.

## Publishing and verification
- This is an independent information platform, not an official National Assembly or APC website unless formally authorised.
- Verify current office, party affiliation, dates, legislative records, project locations, implementing agencies and project status against original records.
- Confirm captions, image permissions and video publication rights before deployment.
- Keep campaign information clearly separate from parliamentary and constituency service information.
- The contact form endpoint is disabled until a verified recipient and email provider are configured.
- The admin page is only a placeholder. Do not use it to store real information or credentials.

## Before production
Configure a verified contact channel, persistent storage, secure administrator authentication, role-based permissions, audit logs, backups, HTTPS, monitoring and a privacy notice. Review the security headers and deployment configuration for the chosen host.
