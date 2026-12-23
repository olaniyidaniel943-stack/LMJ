# LMJ — Public Information Platform

A multi-page public information and media website for Hon. Olamijuwonlo Ayodeji Alao-Akala.

## Stack
- HTML, CSS and vanilla JavaScript
- Node.js and Express
- Project media in `assets/images` and `assets/videos`

## Pages
- Home — overview, interactive photo panels and navigation
- Profile — public profile details with independent source links
- Constituency — Ogbomoso North, Ogbomoso South and Oriire
- Public record — source links and an evidence checklist for updates
- Photos & video — local archive plus attributed external media references
- Campaign information — separate campaign section featuring the supplied empowerment/solar footage
- Admin placeholder — inactive until secure authentication and database storage are implemented

## Motion and interaction
- Scroll reveal and staggered split-text entrances
- Typewriter text accent and kinetic marquee
- Magnetic button movement
- Expanding photo panels on larger screens
- Desktop-only custom cursor and short trail
- Image skeleton loading overlays
- Page transitions and shared-element image lightbox transitions
- Reduced-motion preference support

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

## Media notes
- The Express server serves the repository's `assets` folder at `/assets`.
- Videos use `preload="none"` and do not autoplay.
- The empowerment/solar MP4 is shown on the separate campaign-information page.
- Other locally supplied public-service footage remains in the public gallery.
- Online photo previews remain hosted by their original publishers and are linked to those sources. Confirm reuse permissions before production publication.
- External video cards link to their original YouTube publishers rather than re-hosting the videos.

## Publishing and verification
- This is an independent information platform, not an official National Assembly or APC website unless formally authorised.
- Verify current office, party affiliation, dates, legislative records, project locations, implementing agencies and project status against original records.
- Confirm captions, image permissions and video publication rights before deployment.
- Keep campaign information clearly separate from parliamentary and constituency service information.
- The contact form endpoint is disabled until a verified recipient and email provider are configured.
- The admin page is only a placeholder. Do not use it to store real information or credentials.

## Before production
Configure a verified contact channel, persistent storage, secure administrator authentication, role-based permissions, audit logs, backups, HTTPS, monitoring and a privacy notice. Review the security headers and deployment configuration for the chosen host.
