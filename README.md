# Nexora — Premium Black & Gold IT Company Website

A fully static, responsive, six-page website. No npm, external libraries, CDN, server, database, or internet connection required to view it.

## Run on Windows
1. Extract the ZIP using File Explorer (Extract All).
2. Open the Nexora folder.
3. Double-click index.html. Your browser opens the website.
4. Navigate using the header or footer links.

Optional local server, if Python is already installed:
```powershell
cd path\to\Nexora
python -m http.server 8080
```
Open http://localhost:8080.

## Files
- index.html — Homepage
- about.html — Mission, vision, values, process
- services.html — Four detailed service offerings
- portfolio.html — Four filterable, clearly labelled illustrative concepts
- technologies.html — Proposed technology stack
- contact.html — Local project brief generator with validation and FAQ
- assets/styles.css — Shared responsive design and animations
- assets/script.js — Navigation, scrolling, animation, portfolio filtering and contact brief

## Customize before launch
Nexora is a placeholder brand. Replace the name, company descriptions, mission, service details and metadata where appropriate. Portfolio projects are fictional concepts; replace them with verified client work only when authorized. The technology list is a proposed offering, not a certification claim.

Set your genuine email, phone and contact details. The contact page downloads a text brief locally and never sends it to a company. Connect a genuine form endpoint or backend before promising actual delivery; update the contact page and JavaScript accordingly. Do not put secret API keys in public static files.

To host: upload the entire Nexora folder contents to your static host, using index.html as the default page. Keep folder structure intact. For AWS, use an appropriate S3/CloudFront static hosting setup with HTTPS.

All UI graphics and product illustrations are original CSS compositions, with no external image or font dependencies. Animations respect reduced-motion preferences.
