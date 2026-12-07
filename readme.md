# Resume — Chia-Yang Lu

Web Page: https://maxlu2002.github.io/Resume_Chia-Yang-Lu/

A static one-page résumé (no build step). Chinese by default; `?lang=en` shows English.

## Structure

```
index.html              # page markup, Chinese text (GitHub Pages entry, must stay at root)
favicon.svg, share.jpg  # tab icon and link-preview image
assets/
  css/page.css          # page-specific styles
  js/i18n.js            # English strings
  js/page.js            # language switch
  js/projects.js        # project detail side panel
  js/portrait.js        # hero portrait carousel
  images/
    profile/            # portrait
    certs/              # certification badges
    skills/, social/    # older icons, no longer referenced by index.html
    unused/             # images not referenced by index.html
  icons/                # tool logos fetched by the design kit (see icons-credits.json)
  system.css, system.js, ui/, motion/, layout/, moments/, backgrounds/
                        # design kit runtime (tasteskill); do not edit by hand
```

## Editing content

- Chinese text lives in `index.html`; the matching English string is the same `data-i18n` key in `assets/js/i18n.js`.
- Keep both languages in step when a fact changes.
