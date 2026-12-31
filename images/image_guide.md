# Images: from raw to fast

The files in `images/raw/` are deliberately too big (wide and heavy JPEGs), like photos straight from a phone.
Your job is to make small, sharp versions and use them well.

## 1. Resize and compress (Squoosh, free, in the browser)
1. Open squoosh.app and drop in `hero-raw.jpg`.
2. Resize: width 1600 for the hero (and 800 for a phone version). Product images: 800 wide.
3. Format: WebP (or AVIF), quality about 70-75. Compare the two halves of the preview; go lower until you see damage.
4. Aim: hero under 200 KB, product images under 80 KB each.

## 2. Use them well
```html
<img src="images/hero-1600.webp"
     srcset="images/hero-800.webp 800w, images/hero-1600.webp 1600w"
     sizes="100vw"
     width="1600" height="900"
     alt="Kesar pista cake, cookies, brownies and a cupcake on a wooden table"
     fetchpriority="high">
```
- Always set width and height (stops the layout jumping while images load).
- `loading="lazy"` on images further down the page, never on the hero.
- Alt text describes what matters in the picture. Decorative images get alt="".

## 3. Record what you did
| File | After (KB) | Size (px) | Format |
|---|---|---|---|
| hero-1600 | 102 | 1600 x 900 | WebP |
| hero-800 | 45 | 800 x 450 | WebP |
| kesar-pista-cake | 50 | 800 x 600 | WebP |
| chocolate-truffle-cake | 38 | 800 x 600 | WebP |
| custom-birthday-cake | 44 | 800 x 600 | WebP |
| atta-jaggery-cookies | 68 | 800 x 600 | WebP |
| millet-crackers | 66 | 800 x 600 | WebP |
| eggless-brownies | 68 | 800 x 600 | WebP |
| rose-milk-cupcakes | 44 | 800 x 600 | WebP |
| banana-bread | 64 | 800 x 600 | WebP |
