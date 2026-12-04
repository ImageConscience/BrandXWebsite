# Brand X Commerce

The marketing site for Brand X Commerce. Plain static HTML, CSS and JS served
by a small Express app — no build step, no framework.

## Setup

1. Install dependencies: `npm install`
2. Run the server: `npm start`
3. Open http://localhost:3000 in your browser.

## Pages

| Page | File |
| --- | --- |
| Home | `public/index.html` |
| Growth Marketing | `public/growth-marketing.html` |
| Commerce Operations | `public/commerce-operations.html` |
| CRM | `public/crm.html` |
| How We Work | `public/how-we-work.html` |
| Our Tools | `public/tools.html` |
| Case Studies | `public/case-studies.html` |
| Who We Are | `public/about.html` |
| Free Audit | `public/free-audit.html` |
| Privacy Policy | `public/privacy-policy.html` |
| Terms of Service | `public/terms-of-service.html` |
| Accessibility | `public/accessibility.html` |

```
public/
├── *.html                  the pages above
├── css/tokens.css          design-system tokens, vendored verbatim
├── css/site.css            component CSS from the design system, plus overrides
├── js/site.js              sticky-header state + the Formspree lead form
├── assets/
│   ├── brandx-logo.png     wordmark (and -inverse for the navy footer)
│   ├── hero-field.svg      home-page hero backdrop
│   ├── clients/            client marks for the home-page logo band
│   └── illustrations/      service-card plates
└── images/                 source library the illustrations were derived from
```

Internal links and asset paths are relative, so the site can be served from any
path.

## Accessibility

The site targets WCAG 2.2 Level AA. Every page is checked with axe-core at
desktop and phone widths, plus manual checks for what automated tooling cannot
judge: keyboard order, focus visibility, a pause control for the moving logo
band (2.2.2), reflow at 320px (1.4.10) and 24x24 target sizes (2.5.8). The
public statement, including known gaps, is at `public/accessibility.html` —
keep it honest when the site changes.

## Lead form

`free-audit.html` posts to Formspree (`https://formspree.io/f/mzdoypjj`) with
the fields `name`, `email`, `phone`, `website`, `message`, plus a `_subject`
line and a `_gotcha` honeypot. `js/site.js` submits it as JSON and swaps the
card for an inline confirmation; the form also carries a native `action` and
`method`, so it still works with JavaScript disabled. Nothing is stored on the
server.

## Service-card illustrations

The eleven plates in `assets/illustrations/` are 400×200, set in the site's own
type and token palette. Six were recoloured from the older library in
`public/images/`; five more (`svc-integrations`, `svc-pim`, `svc-automation`,
`svc-bi`, `svc-email`) were drawn to match. Every service card has a plate that
fits what it describes, and no plate repeats within a page.

## History

This site was staged at `/previewsite/` while the previous one-page site served
at `/`, and was promoted to the root once approved. `server.js` keeps a
permanent redirect from `/previewsite/*` so the review links still resolve.

The previous one-page site (`index.html`, `style.css`, `script.js`) and an
unshipped "luxe" home-page concept (`index-luxe.html`, `css/luxe.css`) were
removed at promotion; both are in git history if they are ever wanted back.
