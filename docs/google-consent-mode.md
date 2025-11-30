# Google Consent Mode v2 Guide

TinyConsent automatically integrates with Google Consent Mode v2 for GA4 and Google Ads.

## What is Google Consent Mode?

Google Consent Mode is a framework that lets you adjust how Google tags behave based on user consent. It's required for:

- Google Analytics 4 (GA4)
- Google Ads
- Google Tag Manager

Learn more: [What is Consent Mode v2?](https://tinyconsent.com/what-is-consent-mode-v2)

## Automatic Integration

TinyConsent automatically:

1. Sets default consent state to "denied"
2. Updates consent state when users interact with the banner
3. Signals consent to all Google services

**No additional configuration required.**

## How It Works

### Before User Consent

```javascript
// TinyConsent automatically sets:
gtag('consent', 'default', {
  'analytics_storage': 'denied',
  'ad_storage': 'denied',
  'ad_user_data': 'denied',
  'ad_personalization': 'denied'
});
```

### After User Accepts Analytics

```javascript
// TinyConsent automatically updates:
gtag('consent', 'update', {
  'analytics_storage': 'granted'
});
```

### After User Accepts Marketing

```javascript
// TinyConsent automatically updates:
gtag('consent', 'update', {
  'ad_storage': 'granted',
  'ad_user_data': 'granted',
  'ad_personalization': 'granted'
});
```

## Consent Mode Parameters

| Parameter | TinyConsent Category | Description |
|-----------|---------------------|-------------|
| analytics_storage | Analytics | Google Analytics cookies |
| ad_storage | Marketing | Google Ads cookies |
| ad_user_data | Marketing | User data for ads |
| ad_personalization | Marketing | Personalized advertising |

## Setup Checklist

1. ✅ Add TinyConsent script to your site
2. ✅ Add Google Analytics/Tag Manager script AFTER TinyConsent
3. ✅ That's it - Consent Mode is automatic

### Example Setup

```html
<head>
  <!-- 1. TinyConsent (loads first) -->
  <script src="https://scripts.tinyconsent.com/api/scripts/YOUR_SCRIPT_ID" async></script>
  
  <!-- 2. Google Tag Manager (loads second) -->
  <script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXX"></script>
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'G-XXXXX');
  </script>
</head>
```

## Verifying Integration

### Google Tag Assistant

1. Install [Google Tag Assistant](https://tagassistant.google.com/)
2. Visit your site
3. Check that consent state is being sent correctly

### GA4 DebugView

1. In GA4, go to Admin → DebugView
2. Visit your site with debug mode enabled
3. Verify consent parameters are being received

### Browser Console

Open DevTools and look for consent-related logs:

```
[TinyConsent] Google Consent Mode updated: analytics_storage=granted
```

## Common Issues

### Consent Mode Not Working

1. Ensure TinyConsent loads before Google tags
2. Check that both scripts are in the `<head>`
3. Verify no JavaScript errors in console

### Data Still Being Collected Without Consent

1. Check script load order
2. Ensure you're testing in incognito mode
3. Clear all cookies and localStorage

## Advanced: Consent Mode with GTM

If you use Google Tag Manager, Consent Mode works automatically. TinyConsent sets the consent state before GTM loads.

For GTM-specific consent configuration, see Google's documentation.

## Related Resources

- [What is Consent Mode v2?](https://tinyconsent.com/what-is-consent-mode-v2)
- [Script Blocking Guide](./script-blocking.md)
- [GDPR Cookie Requirements](https://tinyconsent.com/gdpr-cookie-requirements)
- [Cookie Banner Generator](https://tinyconsent.com/cookie-banner-generator)

## Need Help?

Visit [tinyconsent.com](https://tinyconsent.com) for more documentation.

