# Geist McGehee · Portfolio

A static portfolio for GitHub Pages. The HTML, stylesheet, JavaScript, SVG illustrations and fonts are ready to serve directly. The site uses relative paths so it also works under a project URL such as `/portfolio/`.

## Publish on GitHub Pages

1. Unzip the download. Put its contents in the root of your GitHub repository on the `main` branch. Make sure `index.html` and the `assets` folder sit next to each other at the top level. Keep the empty `.nojekyll` file if you use Git.
2. Open **Settings → Pages** in the repository.
3. Under **Build and deployment**, choose **Deploy from a branch**, select **main** and **/ (root)**, then click **Save**.
4. When deployment finishes, use **Visit site** in Pages settings. Check the navigation and contact links.

## Update the site

- Edit text, dates and links in `index.html`. The professional notes use native HTML disclosure elements. Their small charts use inline percentage widths for each bar.
- Adjust colors and spacing in `style.css`. Illustrations live in `assets/`.
- The mobile menu, copy button and copyright year use `script.js`. Navigation, contact links and professional notes also work with scripts disabled.

To preview locally, run `python3 -m http.server 3000` from this directory and open `http://localhost:3000/` in a browser.

## Fonts

Geist and Geist Mono are bundled under the SIL Open Font License in [assets/fonts/OFL.txt](assets/fonts/OFL.txt).
