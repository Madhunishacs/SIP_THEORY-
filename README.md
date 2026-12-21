# SIP THEORY — Frontend

A responsive luxury beverage storefront demo built with HTML, CSS and vanilla JavaScript.

## Run locally
1. Extract the ZIP.
2. Open this folder in VS Code.
3. Open `index.html` with the Live Server extension, or open it directly in a browser.
4. Keep an internet connection available for the externally hosted product photographs and Google Fonts.

## Features
- 12 beverage products with category filters and price sorting
- Product details, size selection and quick add
- Cart and wishlist saved in browser localStorage
- Custom drink builder
- Demo coupon `SIP10`
- Frontend-only demo checkout (no real payment or order processing)
- Responsive layout and mobile navigation

## Photo sources
See `IMAGE-SOURCES.md` for the direct photo URLs. Product photos are hosted by third-party websites and are not bundled in this ZIP.

## Publish with GitHub Pages
1. Create a GitHub repository.
2. Upload the contents of this folder (make sure `index.html` is at the repository root).
3. Open repository **Settings → Pages**.
4. Under **Build and deployment**, select **Deploy from a branch**, choose `main` and `/ (root)`, then Save.
5. Wait for GitHub Pages to publish and open the URL shown on the Pages settings screen.


## Important: real product photos
This version removes the old local SVG drink illustrations. Product cards use the photo URLs in `js/products.js`. Open this extracted folder's `index.html` (or run this folder with Live Server), not an older SIP-THEORY folder. If an old illustration remains visible, stop Live Server, open this folder, and restart Live Server to avoid viewing a previous project or cached page.
