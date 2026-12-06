# InfoMindz website

A redesign of infomindz.com, built with Next.js, TypeScript, Tailwind CSS and Framer Motion. The text, products, customers and contact details all come from the current site.

## Run it locally

```bash
npm install
npm run dev        # open http://localhost:3000
```

## Edit the content

You can change all of the wording without touching the page code:

| What | File |
|---|---|
| Company name, tagline, contact details, address, commitments, values | `content/site.ts` |
| Products: Banking modules, eSHEAMS, TTracker | `content/solutions.ts` |
| Customer list by country, and partners | `content/customers.ts` |
| Colors and fonts | `app/globals.css` (the `@theme` block at the top) |

The headline numbers update themselves: years since 2002, the customer count (rounded down, shown as "50+"), the number of countries and the number of partners.

## Publish

`npm run build` writes a complete static website to the `out/` folder.

- **Your current web host:** upload the contents of `out/` in place of the old files.
- **Vercel:** push this folder to GitHub, import the repo at vercel.com and click Deploy, then add `infomindz.com` under Settings → Domains.

## Before going live

1. **Logo:** the header uses a text wordmark. To use the official logo, put `logo.svg` in `public/` and swap the `Wordmark` component in `components/Nav.tsx` for an `<img>`.
2. **Legal pages:** the Terms and Privacy links still point to the current site (`content/site.ts → links`). Move those pages over before you retire the old site.
3. **Old URLs:** redirect the old pages so existing links and search results keep working:
   `about_us.html → /about/`, `banking.html → /solutions/banking/`, `oil_gas.html → /solutions/oil-gas/`,
   `logistics.html → /solutions/logistics/`, `customer_list.html → /customers/`, `contact-us.html → /contact/`, `enquiry_form.php → /contact/`.
4. **Enquiry form:** it checks every field with animated messages, then opens the visitor's email app with the enquiry addressed to sales@infomindz.com. That works on any host. To send enquiries straight from the page, replace `deliver()` in `components/EnquiryForm.tsx` with a call to a form service or to your existing `enquiry_form.php`.
5. **Support portal:** I removed the Support links because `customerportal.infomindz.com` doesn't respond. Once it's back online, add it to `site.links` in `content/site.ts` and to the nav.
6. **Product images (optional):** add real screenshots of the Banking suite, eSHEAMS and TTracker if you can share them.
7. **Customer names:** these are copied from the current Customer List, with a few spellings corrected. Check that every customer is still happy to be listed.

## 3D and animation

| Where | What |
|---|---|
| Home hero | A network of ATMs sends glowing transactions into a central ledger core, which pulses as each one reconciles |
| Banking | A 3D ATM dispensing notes, with live cash-level bars on its screen |
| Oil & Gas | A stack of safety action cards whose status lights turn from amber to mint as they close out |
| Logistics | A rolling tyre with an RFID tag that sends out a scan pulse each time it passes the reader |
| All pages | Cards that tilt in 3D under the cursor, sections that swing up as you scroll, a spotlight that follows the cursor on dark panels, buttons that pull towards the cursor |

The 3D scenes live in `components/three/`. Each one downloads only when it scrolls into view and pauses when it's off screen. Visitors who've turned on reduced motion see a still frame, and devices without 3D graphics (WebGL) see a flat illustration instead.

## Built-in checks

- Meets WCAG 2.2 AA color contrast, with a skip link, full keyboard navigation (the country tabs use arrow keys) and visible focus outlines.
- Visitors who turn on reduced motion in their system settings get no movement: headlines appear instantly, the scrolling list stops, and the scrolling partner list has a pause button.
- Tested at 375, 768, 1280 and 1920px wide with no horizontal scrolling.
- Includes a title and description for every page, a social-sharing image (`public/og.png`), a sitemap, robots.txt and Organization structured data for search engines.
