# Autopex XADO website

A static website for the XADO product range available through Autopex in Malaysia. The website files are in `dist/`.

## Run locally

With Python 3 installed, run:

```bash
python3 -m http.server 8000 --bind 127.0.0.1 --directory dist
```

Open [http://localhost:8000](http://localhost:8000). Press Ctrl+C in the terminal to stop the server.

Edit the HTML, JavaScript, and assets in `dist/` directly. No build step or package installation is required.
