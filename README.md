# Rayan & Hana: wedding invitation

A static site with no build step. Open `index.html` in a browser, or upload the folder to any host.

- `js/config.js`: all names, dates, venue and wording. Edit this first.
- `js/art.js`: the vector artwork (flowers, lanterns, arches, venue drawing).
- `js/main.js`: the six pages, sealed doors, navigation and floating dust.
- `css/style.css`: layout, colours and animations.
- `index.html`: the title and link-preview tags. These don't read from `config.js`, so update them by hand.
- `public/music/`: the background music. The file name is set in `js/config.js`.
- `assets/`: the favicon and `og-image.jpg` (link-preview picture). Both contain the initials or names.

Add `?open` to the address to skip the sealed doors.
After publishing, change `og:image` and `twitter:image` in `index.html` to full `https://` addresses so that WhatsApp shows the preview.
