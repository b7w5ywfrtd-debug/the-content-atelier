# The Content Atelier

A responsive, single-page website for The Content Atelier. It uses plain HTML, CSS and JavaScript, so it has no build step, paid software, or subscription requirement.

## Preview

Open `index.html` in a browser. The Google Fonts link enhances the typography; system serif and sans-serif fonts provide a fallback if fonts are unavailable.

## Before publishing

1. Open `script.js` and set `CONTACT_EMAIL` to the studio's real inbox. The contact form opens the visitor's email app with their message prefilled; it does not transmit or store form submissions.
2. Confirm the indicative EUR package prices and deliverable counts in `index.html` before publishing. The pricing section says final scope is confirmed in a proposal.
3. If desired, replace the CSS-drawn concept illustrations with approved photography or real project images. The current portfolio is clearly identified as fictional concept work.

## Free hosting with GitHub Pages

1. Create a public repository on GitHub and add these files at its top level.
2. In the repository, open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then save.
4. GitHub Pages will provide a free `github.io` address after deployment. A custom domain is optional and may have a separate registration cost.

The site has no server-side dependencies. The contact action uses the visitor's email application, so it works without a form service or paid backend.
