# Script Blocking Guide

Learn how TinyConsent blocks tracking scripts until users consent.

## How It Works

TinyConsent automatically detects and blocks common tracking scripts until the user provides consent. This is required for GDPR compliance.

### Blocked Script Categories

1. **Analytics** - Google Analytics, Mixpanel, Amplitude, etc.
2. **Marketing** - Facebook Pixel, Google Ads, LinkedIn Insight, etc.
3. **Necessary** - Never blocked (essential for site function)

## Automatic Detection

TinyConsent automatically detects and manages these scripts:

| Script | Category | Auto-Detected |
|--------|----------|---------------|
| Google Analytics (gtag.js) | Analytics | ✅ |
| Google Analytics (analytics.js) | Analytics | ✅ |
| Google Tag Manager | Analytics | ✅ |
| Facebook Pixel | Marketing | ✅ |
| Google Ads | Marketing | ✅ |
| LinkedIn Insight | Marketing | ✅ |
| Twitter Pixel | Marketing | ✅ |
| Hotjar | Analytics | ✅ |
| Mixpanel | Analytics | ✅ |

## Best Practices

### 1. Load TinyConsent First

Always load TinyConsent before other scripts:

```html
<head>
  <!-- Load TinyConsent FIRST -->
  <script src="https://scripts.tinyconsent.com/api/scripts/YOUR_SCRIPT_ID" async></script>
  
  <!-- Then other scripts -->
  <script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXX"></script>
</head>
```

### 2. Script Order Matters

```html
<!-- ✅ Correct order -->
<script src="https://scripts.tinyconsent.com/api/scripts/YOUR_SCRIPT_ID" async></script>
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXX"></script>

<!-- ❌ Incorrect - GA loads before TinyConsent can block it -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXX"></script>
<script src="https://scripts.tinyconsent.com/api/scripts/YOUR_SCRIPT_ID" async></script>
```

## Consent Categories

TinyConsent uses three consent categories:

| Category | Description | Can Be Blocked |
|----------|-------------|----------------|
| Necessary | Essential for site function | No |
| Analytics | Usage tracking, heatmaps | Yes |
| Marketing | Ads, retargeting, social | Yes |

Users can accept/reject each category independently.

## After Consent

When a user gives consent:

1. Their preference is stored locally
2. Blocked scripts are immediately loaded
3. Google Consent Mode is updated
4. On future visits, scripts load automatically

## Verifying Script Blocking

### Chrome DevTools

1. Open DevTools (F12)
2. Go to Network tab
3. Visit your site in incognito
4. Before accepting cookies, you should NOT see:
   - google-analytics.com requests
   - facebook.com/tr requests
   - Other tracking pixels

5. After accepting, these requests should appear

### Console Logs

TinyConsent logs consent events to the console (in development):

```
[TinyConsent] Consent updated: { analytics: true, marketing: false }
[TinyConsent] Loading blocked scripts for category: analytics
```

## Troubleshooting

### Scripts Still Running Before Consent

1. Check script load order
2. Ensure TinyConsent script is in `<head>`
3. Clear browser cache and test in incognito

### Scripts Not Loading After Consent

1. Verify the consent was recorded (check localStorage)
2. Check browser console for errors
3. Ensure scripts aren't being blocked by ad blockers

## Related Resources

- [Google Consent Mode Guide](./google-consent-mode.md)
- [GDPR Cookie Requirements](https://tinyconsent.com/gdpr-cookie-requirements)
- [How to Block Cookies Before Consent](https://tinyconsent.com/how-to-block-cookies-before-consent)
- [What is Consent Mode v2?](https://tinyconsent.com/what-is-consent-mode-v2)

## Need Help?

Visit [tinyconsent.com](https://tinyconsent.com) for more documentation.

