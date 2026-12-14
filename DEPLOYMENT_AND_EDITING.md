# inUse PH homepage — deployment and offer-editing notes

## Site URL

https://teb4rts.github.io/inuse-ph-website/

Source repository: https://github.com/TEB4rts/inuse-ph-website (public). The static page is `index.html` at the repository root. No build step or paid hosting is needed. GitHub Pages serves the `main` branch from `/` and deploys commits automatically.

## Change offers in one line

1. Open `index.html` in the repository and search for `OFFERS DATA — EDIT HERE`.
2. In the `const OFFERS=[ ... ];` array, add one object on a new line. Give it a new unique `id`. Example:

   ```js
   {id:7,n:'New offer name',p:149,k:'vault',d:'Short accurate description.',kind:'raket',url:'https://raketph.com/inuse'},
   ```

3. If adding at the end, put a comma after the existing last offer, then add the new line before the closing `];`. Keep the JavaScript punctuation intact.
4. Set `p` to a PHP number (for example `149`), or `null` if the price varies. Use `kind:'raket'` for paid offers and set `url` to the exact live product listing when available. Use the existing URL only as a placeholder. Use `kind:'free'` for a free resource. `d` should describe only what is actually included. `license` is optional; include it when a specific use license applies.
5. `k` chooses an existing card-art style: `claude`, `vault`, `reels`, `launch`, `designs`, or `free`. Reuse the closest style for a new offer.
6. Save/commit the change to `main`. GitHub Pages will redeploy automatically; then open the URL above to confirm the card and link.

Please do not add customer quotes, delivery promises, resell rights, or payment claims unless they have been confirmed. Current paid-card links all use the requested Raket.PH placeholder `https://raketph.com/inuse`; replace each `url` with its verified listing URL when available. Prices and bundle contents are the owner-provided details and should be checked against the actual listings before promoting.

## Publishing setup

The repository is already configured to publish from `main` at the repository root. For future reference in GitHub, open **Settings → Pages → Build and deployment**, choose **Deploy from a branch**, then select **main** and **/(root)**. Commits to `main` publish automatically. Keep `index.html` in the root; this site needs no compilation.

The site is static: it does not process orders or store newsletter signups. Paid buttons link to Raket.PH; the newsletter button opens an email draft asking for the 10% welcome code. Tool School requests use the Facebook Page CTA. The Google Drive freebies folder itself was not verified because Drive was not connected in the available account session.
