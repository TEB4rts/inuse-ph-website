# inUse PH — deployment and editing notes

## Live site and source

- Site: https://teb4rts.github.io/inuse-ph-website/
- Repository: https://github.com/TEB4rts/inuse-ph-website
- GitHub Pages publishes the `main` branch from the repository root. This is a static site; no build tool or paid hosting is required.

## Page map

- `index.html` — learning-first home, embedded Lesson 1 video, and learning links.
- `learn.html` — Tool School tracks, local progress tracker, current-week challenge, and VA niche finder.
- `guides.html` — free cheat sheet, quizzes, checklists, calculator, short guides, flashcards, and searchable/filterable glossary.
- `shop.html` — current offer list and FAQs.
- `about.html` — brand story and contact links.
- `assets/site.css`, `assets/site.js`, `assets/offers.js` — shared design, browser interactions, and offer data.
- `sitemap.xml`, `robots.txt` — public page discovery and crawler rules. Canonical and social-preview metadata is included in each published page head.
- The promo video, poster, logo, and mascot media are public assets on the GitHub release [`site-video-v1`](https://github.com/TEB4rts/inuse-ph-website/releases/tag/site-video-v1).

## Add an offer in one line

1. Open `assets/offers.js` and find `OFFERS DATA — EDIT HERE`.
2. Add one object on a new line inside `window.OFFERS`. Example:

   ```js
   {id:'new-item',name:'Verified offer name',price:149,art:'vault',description:'Short accurate description.',kind:'raket',url:'https://raketph.com/inuse'},
   ```

3. Give the offer a unique `id`. Supported `art` keys are `claude`, `vault`, `reels`, `launch`, `designs`, and `freebies`. Use `price:null` for a price that varies; use `kind:'free'` for a free resource and point it to an existing page section.
4. Keep the last item’s comma punctuation valid. Confirm the product title, price, contents, license, and delivery before publishing. Paid links still point to the Raket.PH placeholder until exact listing URLs are verified.

The product card art is generated as embedded SVG by the shared script, so it does not depend on external image hosts.

## Test and publish

Serve the root directory locally (for example `python -m http.server 8000`) and check all five pages. Confirm the video can load metadata and play, the CSV/checklist downloads work, the quiz returns a result, and the layout has no horizontal overflow at mobile widths. Commit to `main`; GitHub Pages redeploys from the root. Wait for the Pages build to report `built`, then verify the public URL.

## Important boundaries

This static site does not process orders or payments, store newsletter signups, or send files automatically. It uses meta-delivered CSP and referrer policies; GitHub Pages cannot set custom HTTP response headers from this repository, so server-only headers (including HSTS, `X-Content-Type-Options`, and `frame-ancestors`) are not configured here. The welcome-code CTA opens an email draft asking whether a 10% first-bundle code is currently available; code availability and terms are unverified, and the user must review and send the request. Quiz demand is self-reported, not live market research. Additional Drive-folder sharing is manual when available. No work or income is promised.
