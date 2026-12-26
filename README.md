# Autopex XADO website

A static website for the XADO product range available through Autopex in Malaysia. The website files are in `dist/`.

## Start collaborating

Clone the working branch with the complete media library included.

```bash
git clone --branch codex/xado-malaysia https://github.com/jaeshen13/autopex.git
cd autopex
git switch -c feature/your-change
```

Open a pull request targeting `codex/xado-malaysia` after testing. Contributors without write access can use a fork.

## Run locally

With Python 3 installed, run:

```bash
python3 -m http.server 8000 --bind 127.0.0.1 --directory dist
```

Open [http://localhost:8000](http://localhost:8000). Press Ctrl+C in the terminal to stop the server.

Edit the HTML, JavaScript, and assets in `dist/` directly. No build step or package installation is required.

On Windows the Python launcher also works with `py -m http.server 8000 --bind 127.0.0.1 --directory dist`.

## Site guide

- `index.html` contains the homepage, oil finder, technology section, videos and contact links.
- `finder.js` uses the engine and year ranges in `vehicle-guide.js`. Only profiles with product IDs show automatic matches. The first ID is the primary recommendation. Keep the manufacturer source with each range. `finder.css` styles the vehicle form. A selectable year or engine is a lookup option, not proof of compatibility. Check engine codes, market, service interval, emissions equipment, grade and manufacturer requirements before changing a match. Keep unconfirmed products out of automatic results.
- `products.html` contains 23 active catalogue cards. Keep product numbers stable. Pages 19 and 20 redirect old bookmarks to the catalogue.
- `product-*.html` contains product details, enlarged photos and related links. Update corresponding cards and oil finder entries when changing a pack size.
- `site.css` and `motion.js` control responsive layout, navigation, search, filters and media. The technology animation uses `comparison.js` and `piston.js`.
- Serve only `dist/`. The repository includes the original website video files. The review preview uses compressed versions.

Before submitting changes, test desktop and phone layouts, catalogue filtering, zoom, related products, video playback and contact links. Keep stock records, internal reviews, credentials and hosting configuration out of commits.
