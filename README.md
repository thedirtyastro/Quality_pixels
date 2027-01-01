# Quality Pixels

A gallery of HD stills from Tamil films. Plain HTML, CSS and JavaScript, with no build step and nothing loaded from other sites.

## Run it

Open `index.html` in your browser.

```bash
git clone https://github.com/thedirtyastro/Quality_pixels.git
```

## Add a film

1. Save the still as WebP at two widths, 720px and up to 1600px, in `assets/stills/`. Name them `<slug>-720.webp` and `<slug>-1600.webp`.
2. Add a line for the film at the top of `assets/js/site.js`.

The original JPGs are in `assets/images/`.

## Files

```
index.html            The whole site
assets/css/site.css   Styles
assets/js/site.js     Film list, film picker and full-size viewer
assets/stills/        Web-sized stills
assets/fonts/         Archivo (SIL Open Font License)
gallery.html          Sends old links to the films section
album1.html           Sends old links to the films section
```
