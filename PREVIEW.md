# Preview site — `/previewsite`

The redesigned seven-page marketing site is staged at
**`https://brandxcommerce.com/previewsite/`**, alongside the current one-page
site, which is unchanged and still serves at `/`.

Nothing outside `public/previewsite/` was touched, so the preview can be shown,
revised or thrown away without any risk to the live site.

## What's in it

| Page | File |
| --- | --- |
| Home | `index.html` |
| Home (luxe concept) | `index-luxe.html` |
| Growth Marketing | `growth-marketing.html` |
| How We Work | `how-we-work.html` |
| Commerce Operations | `commerce-operations.html` |
| CRM | `crm.html` |
| Our Tools | `tools.html` |
| Case Studies | `case-studies.html` |
| Who We Are | `about.html` |
| Free Audit | `free-audit.html` |

```
public/previewsite/
├── *.html                    the pages above
├── css/tokens.css            design-system tokens, vendored verbatim
├── css/site.css              component CSS extracted from the DS bundle, plus overrides
├── js/site.js                sticky-header state + the Formspree lead form
└── assets/
    ├── brandx-logo.png       wordmark (and -inverse for the navy footer
    │                         and the luxe header, which keeps the green mark)
    ├── hero-field.svg        home-page hero backdrop, drawn in the plate idiom
    ├── clients/              client marks for the home-page logo bands
    └── illustrations/        service-card plates (see below)
```

The site is plain static HTML/CSS/JS — no build step, no framework, no new
dependencies — matching how the current site is built. `server.js` needed no
changes: `express.static` already serves the folder and its `index.html`.

## Promoting it to the full site

Internal links and asset paths are all **relative**, so the folder works
unchanged at the root. To promote:

1. Delete the staging `noindex` line near the top of each page's `<head>`:
   ```
   <!-- PREVIEW STAGING ONLY — delete this line when promoting to the live root. -->
   <meta name="robots" content="noindex, nofollow" />
   ```
2. Move the contents of `public/previewsite/` up into `public/`, replacing the
   current `index.html`, `style.css` and `script.js`.
3. Optionally add extensionless routes in `server.js` (e.g. `/growth-marketing`
   → `growth-marketing.html`) and 301s from the old anchors (`/#services`,
   `/#proprietary`) to the new pages.

Until then the preview is excluded from search indexing by the `noindex` meta
tag on every page.

## Lead form

`free-audit.html` posts to the **same Formspree endpoint as the live site**
(`https://formspree.io/f/mzdoypjj`) with the same field names — `name`, `email`,
`phone`, `website`, `message` — plus the same `_subject` line and `_gotcha`
honeypot, so submissions land in the existing inbox and look identical to
today's. The form has a native `action`/`method` as well, so it still submits
without JavaScript.

## Service-card illustrations

The design handoff shipped the service cards on the pillar pages with empty
plates ("illustration pending — source asset not vendored"). Six are filled
from the existing image library (`public/images/svc-*.svg`), recolored from the
old palette to the new design tokens and copied to `assets/illustrations/`. The
originals in `public/images/` are untouched.

Five more were drawn in the same house style to cover work the old library had
no asset for — `svc-integrations`, `svc-pim`, `svc-automation`, `svc-bi` and
`svc-email`. All eleven plates are 400×200, use the token palette, and are set
in the site's own type (Schibsted Grotesk / Instrument Sans).

Every service card across the three pillar pages now has a plate that matches
what it describes, and no plate repeats within a page.

## Unused assets

`assets/clients/` also holds `little-tuxedos.webp` and the white-on-transparent
originals of the Blacktie and Museum of Graffiti marks. They aren't referenced
yet — they're kept so the client marquee can be extended without re-sourcing.
