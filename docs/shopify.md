# Shopify Integration Guide

Add TinyConsent to your Shopify store.

**Full guide**: [tinyconsent.com/cookie-banner-for-shopify](https://tinyconsent.com/cookie-banner-for-shopify)

## Step 1: Get Your Script

Generate your script at [tinyconsent.com](https://tinyconsent.com).

## Step 2: Add to Theme

1. Go to **Online Store → Themes**
2. Click **Actions → Edit code** on your active theme
3. Find `theme.liquid` in the Layout folder
4. Locate the `<head>` tag
5. Add your TinyConsent script right after `<head>`:

```liquid
<head>
  <!-- TinyConsent Cookie Banner -->
  <script src="https://scripts.tinyconsent.com/api/scripts/YOUR_SCRIPT_ID" async></script>
  
  <!-- Rest of your head content -->
  {{ content_for_header }}
</head>
```

## Step 3: Save

Click **Save** in the top right corner.

## Verify Installation

1. Visit your store in a private/incognito window
2. The cookie banner should appear
3. Test accept/reject functionality

## Shopify Markets & Multi-Region

TinyConsent automatically detects user location and adjusts the banner accordingly:

- EU visitors see GDPR-compliant options
- California visitors see CCPA-compliant options
- Other regions see appropriate messaging

## Common Issues

### Banner Not Showing

- Clear Shopify's theme cache
- Check if you have another cookie app installed
- Verify the script is in the correct location

### Conflicts with Shopify Apps

Some Shopify apps include their own cookie banners. To use TinyConsent:

1. Disable or remove conflicting cookie apps
2. Clear your browser cache
3. Test in incognito mode

## Privacy Policy Page

Create a privacy policy for your Shopify store:

1. Generate at [tinyconsent.com/privacy-policy-generator](https://tinyconsent.com/privacy-policy-generator)
2. In Shopify: **Online Store → Pages → Add page**
3. Paste your privacy policy content
4. Add to footer navigation

## Related Guides

- [Cookie Banner Generator](https://tinyconsent.com/cookie-banner-generator)
- [Privacy Policy Generator](https://tinyconsent.com/privacy-policy-generator)
- [GDPR Cookie Requirements](https://tinyconsent.com/gdpr-cookie-requirements)
- [CCPA Cookie Requirements](https://tinyconsent.com/ccpa-cookie-requirements)

## Need Help?

Visit [tinyconsent.com](https://tinyconsent.com) for more documentation.

