# Troubleshooting Guide

Common issues and solutions for TinyConsent.

## Banner Not Appearing

### Check Script Placement

The script must be in the `<head>` section:

```html
<head>
  <script src="https://scripts.tinyconsent.com/api/scripts/YOUR_SCRIPT_ID" async></script>
</head>
```

### Verify Script ID

1. Log into your [TinyConsent Dashboard](https://tinyconsent.com/dashboard)
2. Copy your script code
3. Compare with what's on your site

### Clear Cache

- Clear browser cache
- Clear any CDN cache (Cloudflare, etc.)
- Clear CMS cache (WordPress, etc.)

### Test in Incognito

Use incognito/private browsing to rule out:
- Cached consent preferences
- Browser extensions blocking the script

### Check for Errors

1. Open browser DevTools (F12)
2. Go to Console tab
3. Look for any red error messages

### Ad Blockers

Some ad blockers may block cookie consent scripts. Test with ad blockers disabled.

## Banner Appears Multiple Times

### Duplicate Scripts

Check that you only have ONE TinyConsent script tag:

```html
<!-- ❌ Wrong - multiple scripts -->
<script src="https://scripts.tinyconsent.com/api/scripts/YOUR_SCRIPT_ID" async></script>
<script src="https://scripts.tinyconsent.com/api/scripts/YOUR_SCRIPT_ID" async></script>

<!-- ✅ Correct - single script -->
<script src="https://scripts.tinyconsent.com/api/scripts/YOUR_SCRIPT_ID" async></script>
```

### Conflicting Cookie Banners

If you have another cookie solution installed:
1. Remove the other cookie banner
2. Clear all caches
3. Test TinyConsent alone

## Scripts Not Being Blocked

### Script Load Order

TinyConsent must load BEFORE tracking scripts:

```html
<!-- ✅ Correct order -->
<script src="https://scripts.tinyconsent.com/api/scripts/YOUR_SCRIPT_ID" async></script>
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXX"></script>

<!-- ❌ Wrong order -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXX"></script>
<script src="https://scripts.tinyconsent.com/api/scripts/YOUR_SCRIPT_ID" async></script>
```

### Inline Scripts

Inline tracking code may not be blocked. Move to external scripts where possible.

## Consent Not Being Remembered

### localStorage Blocked

Some browsers block localStorage in certain contexts:
- Safari with "Prevent cross-site tracking" enabled
- Firefox with Enhanced Tracking Protection
- Incognito mode in some browsers

### Multiple Domains

Consent is stored per-domain. If your site uses multiple domains, consent must be given on each.

## Google Analytics Still Tracking

### Verify Consent Mode

1. Open DevTools → Console
2. Look for consent mode updates
3. Check Network tab for analytics requests before consent

### GTM Configuration

If using Google Tag Manager, ensure:
1. Consent Mode is enabled in GTM
2. Tags are configured to respect consent

See [Google Consent Mode Guide](./google-consent-mode.md)

## Styling Issues

### Banner Hidden Behind Elements

Check z-index conflicts:

```css
/* TinyConsent uses high z-index, but some sites may override */
.your-header {
  z-index: 9999; /* May conflict */
}
```

### Banner Too Wide/Narrow

All styling is controlled via your [Dashboard](https://tinyconsent.com/dashboard). No CSS needed on your site.

## Performance Issues

### Slow Page Load

TinyConsent is designed to be lightweight (<5KB). If you notice slowdowns:

1. Check that `async` attribute is present
2. Verify no duplicate scripts
3. Check other scripts on your page

### Core Web Vitals

TinyConsent is optimized for Core Web Vitals:
- Async loading doesn't block rendering
- Minimal JavaScript execution
- No layout shifts

## Framework-Specific Issues

### Next.js Hydration Warnings

Use the Next.js Script component:

```tsx
import Script from 'next/script';

<Script
  src="https://scripts.tinyconsent.com/api/scripts/YOUR_SCRIPT_ID"
  strategy="afterInteractive"
/>
```

### WordPress Caching

Clear these caches after adding TinyConsent:
- WP Super Cache
- W3 Total Cache
- Cloudflare
- Your hosting provider's cache

### Shopify

- Clear theme cache
- Test on a non-cached URL (add `?preview_theme_id=xxx`)

## Still Having Issues?

1. Check our [FAQ](https://tinyconsent.com/cookie-banner-generator)
2. Read [What is a Cookie Banner?](https://tinyconsent.com/what-is-a-cookie-banner)
3. Visit [tinyconsent.com](https://tinyconsent.com) for more help

## Related Guides

- [Quick Start](./quickstart.md)
- [Script Blocking](./script-blocking.md)
- [Google Consent Mode](./google-consent-mode.md)
- [Cookie Banner Generator](https://tinyconsent.com/cookie-banner-generator)

