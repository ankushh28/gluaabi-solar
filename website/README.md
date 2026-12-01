# Gulaabi Solar website

A plain HTML/CSS/JS website. No build step and no monthly cost. Open `index.html` in a browser to see it.

## Pages
| File | What it is |
|---|---|
| `index.html` | Home: solar calculator, prices, how it works, FAQ, quote form |
| `subsidy.html` | PM Surya Ghar subsidy guide for Jaipur |
| `business.html` | Commercial / industrial solar, with its own form |
| `blog/` | Guides (articles) list, plus one sample article |
| `privacy.html` | Privacy policy (needed because the form collects phone numbers) |

## Before going live: replace these
1. **Brand name** "Gulaabi Solar": already set. Check that nobody in Jaipur already uses it.
2. **Phone / WhatsApp**: set to 94147 67321. To change it, edit the top of `assets/main.js` and replace the number in the HTML files.
3. **Domain**: the site uses `https://gulaabi-solar.netlify.app` for now. When you buy your own domain, replace that address in the HTML files, `sitemap.xml` and `robots.txt`.
4. **Office address**: not shown yet. Add it to the quote section of `index.html` and the footers when you have one.
5. **Lead sheet**: follow `google-sheet-setup.md`.
6. **Prices**: the calculator's numbers are in `CALC` at the top of `assets/main.js`, and the price cards are in `index.html`. Update them when your vendor's rates change.

## Put it online (free)
- **Netlify** or **Cloudflare Pages**: drag and drop the `website` folder and connect your domain.
- Then add the site to **Google Search Console** and submit `sitemap.xml`.
- Create a **Google Business Profile** (category: "Solar energy company") and link it to the site.

## Adding a new article
1. Copy `blog/jvvnl-net-metering-jaipur.html` to a new file, e.g. `blog/solar-panel-cleaning-jaipur.html`.
2. Change the `<title>`, `description`, `canonical`, the `h1` and the article text.
3. Copy one `<a class="post">` card in `blog/index.html` and point it to the new file.
4. Add the URL to `sitemap.xml`.

Write from real jobs: real photos, real bills, real Jaipur areas. That's what ranks, and it's what people trust.
