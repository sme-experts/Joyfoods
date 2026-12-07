Joy Foods website

For static hosting, upload the website folder. Its index.html is the homepage.
The seven category pages are in website/categories, with flavour descriptions.
For local preview, serve the website folder over HTTP, for example:
  python -m http.server 8000 --directory website
Then open http://localhost:8000.

The original source is in scripts and dist. Run node scripts/build.mjs
from this folder to regenerate the JavaScript Worker in dist/server.
