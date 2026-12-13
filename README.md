# A. Villeneuve Mechanical — website

Static site built with [Eleventy](https://www.11ty.dev/). Content lives in plain files so it's easy to edit:

| What | Where |
|---|---|
| Company facts (phone, emails, address, hours, menu) | `src/_data/site.json` |
| Home page text | `src/_data/home.json` |
| Page layout / header | `src/_includes/` |
| Styles (colours at the top) | `src/assets/css/styles.css` |
| Photos | `src/assets/img/` |
| Logos (SVG from the official logo pack; `-white` versions for dark backgrounds) | `src/assets/img/logo/` |

## Run locally

```
npm install
npm run dev      # preview at http://localhost:8080
npm run build    # output in _site/
```

## Staging vs. production

The site is **live** at https://www.villeneuvemechanical.com (domain pointed at Vercel on 2026-12-13). `site.staging` is `false` and `robots.txt` allows crawlers. `vercel.json` still sends `X-Robots-Tag: noindex` on the `villeneuve-website.vercel.app` address only, so Google indexes just the real domain. Old WordPress addresses are redirected in `vercel.json`.

## Placeholders still in use

- Hero photo (`src/assets/img/hero-service-van.jpg`): the van lettering shows the old phone number 622-8835. The owner confirmed (2026-12-13) that this number still rings through, so the photo is fine to use. 807-622-5555 remains the number to use in all text.
- Projects band photo (`src/assets/img/project-piping.jpg`): placeholder until a finished-project photo is chosen
- Service card photos on the home page (`src/_data/home.json`): icons for now
