# Gulaabi Solar: Next.js website

Rooftop solar website for Jaipur. Built with **Next.js 16** (App Router, TypeScript) as a fully static site, so every page is plain HTML that Google can read instantly.

## Commands
```powershell
npm install        # first time only
npm run dev        # work on the site at http://localhost:3000
npm run build      # creates the final site in the "out" folder
```

## Where to change things
| What | File |
|---|---|
| Phone, WhatsApp, live address (domain), Google Sheet link | `lib/site.ts` |
| Calculator prices and assumptions | `lib/site.ts` (`CALC`) |
| Price cards, FAQ, home page sections | `app/page.tsx` |
| Subsidy page | `app/subsidy/page.tsx` |
| Business page | `app/business/page.tsx` |
| Blog articles | `lib/posts.tsx` |
| Colours, spacing, fonts | `app/globals.css` |
| Header, footer, mobile bar | `components/Chrome.tsx`, `components/Footer.tsx` |

## Adding a new article
1. Open `lib/posts.tsx`.
2. Copy the whole `{ slug: ..., Body: () => (...) }` block and paste it at the **top** of the list.
3. Change `slug` (this becomes the URL), `title`, `short`, `description`, `tag`, the dates and the text inside `Body`.
4. Run `npm run build`. The blog list, footer links, sitemap and Google data all update on their own.

## SEO built in
- Pre-rendered static HTML for every page, with clean URLs (`/subsidy/`, `/blog/...`)
- Unique title, description and canonical link per page
- Open Graph + Twitter cards with a generated share image (`app/opengraph-image.tsx`)
- Structured data for Google: LocalBusiness, WebSite, FAQPage, price list (Product/Offer), HowTo (subsidy steps), Service, Blog/BlogPosting, BreadcrumbList
- `sitemap.xml`, `robots.txt` and a web manifest, generated automatically
- Self-hosted Mukta font (Latin + Hindi), so text appears instantly with no layout shift
- Jaipur geo tags, `en-IN` language, accessible markup (skip link, labels, breadcrumbs)

## Publishing (Netlify, free)
1. Run `npm run build`.
2. Go to app.netlify.com, open your site → **Deploys**, and drag the **`out`** folder onto the page.
3. Domain: the site currently uses `https://gulaabi-solar.netlify.app`. When you buy your own domain, change `url` in `lib/site.ts`, rebuild and re-upload.

After it's live: add the site to **Google Search Console**, submit `sitemap.xml`, and link it from your **Google Business Profile**.

## Lead sheet
See `google-sheet-setup.md` to send every enquiry to a Google Sheet. Until then, the form sends enquiries over WhatsApp.

## Note about `scripts/fix-export.mjs`
Runs automatically after every build. It works around a Next.js 16 static-export bug so instant page-to-page navigation works on static hosts. Leave it in place.
