# Kesar Bakes landing page

A responsive business landing page for **Kesar Bakes** (a fictional mother-and-daughter eggless home bakery in Indore): hero banner, 8-item menu grid, why-us section with first-order offer (`FIRSTBITE`), fictional sample reviews, accessible order enquiry form, and footer.

**Live page:** _(Paste your GitHub Pages or Netlify URL here after publishing)_

## Screenshots

| Phone (360 px) | Laptop (1280 px) |
|---|---|
| ![Kesar Bakes landing page on a 360 px phone viewport](screenshots/phone-360.png) | ![Kesar Bakes landing page on a 1280 px laptop viewport](screenshots/laptop-1280.png) |

## What I built

- **Semantic HTML5 layout (`index.html`)**: Skip link, sticky `<header>` with the Kesar Bakes SVG mark and primary `<nav>`, `<main>` with `<section>` blocks (`Hero`, `Our menu`, `Why choose Kesar Bakes`, `Sample customer reviews`, `Send an order enquiry`), and `<footer>` with hours, fictional sample WhatsApp number (`+91 10000 00000`), and the required fictional disclaimer.
- **Responsive CSS Grid & Flexbox (`styles.css`)**:
  - Menu cards adapt across breakpoints: **1 column** on phones (`360 px`), **2 columns** on tablets (`768 px`), and **4 columns** on laptops (`1280 px`).
  - Brand palette strictly follows WCAG AA contrast from `content/colour_contrast.md` (`#4A2C21` cocoa text on `#FFF6E9` cream, `#FFFFFF` white, and `#E8A33D` saffron; `#3E6B34` dark leaf for green text/buttons; saffron never used as text on cream or white).
  - All interactive buttons and links are at least `44 px` tall.
- **Compressed WebP imagery (`images/`)**:
  - Hero uses responsive `srcset` (`hero-800.webp` 45 KB, `hero-1600.webp` 102 KB — under 200 KB) with `fetchpriority="high"`.
  - Every one of the 8 menu items has its own dedicated `800 × 600` WebP photograph (38–68 KB each — all under 80 KB) with `width`, `height`, `loading="lazy"`, and descriptive `alt` text.
- **Accessible order enquiry form (`index.html`, `script.js`)**:
  - Configured for **Netlify Forms** (`data-netlify="true"`, `name="kesar-bakes-enquiry"`).
  - Visible `<label>` for every input, `<fieldset>` and `<legend>` for the Delivery/Pickup radio group, required fields marked in words (`(required)`), and inline validation with the exact error messages from `content/enquiry_form_spec.md` (including 24-hour notice validation for custom birthday cakes and conditional delivery address validation).
  - Confirmation banner shown on valid submit: *"Thank you! We reply on WhatsApp within a day to confirm your order."*
- **Optional portfolio upgrade**: Light scroll-reveal animations using `IntersectionObserver` that automatically switch off when `prefers-reduced-motion: reduce` is enabled.

## Image compression summary

| Image | Size (px) | Format | File size |
|---|---|---|---|
| `images/hero-1600.webp` | 1600 × 900 | WebP | 102 KB |
| `images/hero-800.webp` | 800 × 450 | WebP | 45 KB |
| `images/kesar-pista-cake.webp` | 800 × 600 | WebP | 50 KB |
| `images/chocolate-truffle-cake.webp` | 800 × 600 | WebP | 38 KB |
| `images/custom-birthday-cake.webp` | 800 × 600 | WebP | 44 KB |
| `images/atta-jaggery-cookies.webp` | 800 × 600 | WebP | 68 KB |
| `images/millet-crackers.webp` | 800 × 600 | WebP | 66 KB |
| `images/eggless-brownies.webp` | 800 × 600 | WebP | 68 KB |
| `images/rose-milk-cupcakes.webp` | 800 × 600 | WebP | 44 KB |
| `images/banana-bread.webp` | 800 × 600 | WebP | 64 KB |

## How I checked it

- **No sideways scrolling at 360 px**: Yes — verified in browser at `360 × 740`, `768 × 1024`, and `1280 × 800` with zero horizontal overflow.
- **Every link and image works**: Verified all section anchor links (`#menu`, `#why-us`, `#reviews`, `#enquiry`), quick-select menu links, and all 10 image/SVG assets return HTTP 200 with zero console errors.
- **Touch targets**: Verified all header links, CTA buttons, menu card buttons, submit button, and footer links (including `+91 10000 00000`) are at least `44 px` tall.
- **Form validation**: Tested empty submission, custom birthday cake with same-day date (`"Custom cakes need 24 hours' notice."`), and valid submission confirmation message.
- **Lighthouse (mobile)**: _(Run Chrome DevTools Lighthouse on the published URL and record: Performance __, Accessibility __, Best practices __, SEO __)_

## What I would improve next

- Add category filter pills (All, Cakes, Cookies, Brownies and cupcakes, Healthy bakes) and dynamic menu rendering from `content/menu.json` in Task 3.
- Add a live order estimate preview in the enquiry form showing when an order qualifies for free delivery (orders above ₹800) and the `FIRSTBITE` 10% first-order discount.
