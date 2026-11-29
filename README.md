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

The site is currently **staging**: `site.staging` is `true`, `robots.txt` blocks crawlers, and `vercel.json` sends `X-Robots-Tag: noindex`. All three must be flipped at launch.

## Placeholders still in use

- Hero photo (`src/assets/img/hero-service-van.jpg`): temporary. The van lettering shows the old phone number 622-8835, which must not appear on the launched site. Replace or crop before launch.
- Projects band photo (`src/assets/img/project-piping.jpg`): placeholder until a finished-project photo is chosen
- Service card photos on the home page (`src/_data/home.json`): icons for now
