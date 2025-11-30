# Webflow Integration Guide

Add TinyConsent to your Webflow site.

**Full guide**: [tinyconsent.com/cookie-banner-for-webflow](https://tinyconsent.com/cookie-banner-for-webflow)

## Step 1: Get Your Script

Generate your script at [tinyconsent.com](https://tinyconsent.com).

## Step 2: Add Custom Code

### Site-Wide (Recommended)

1. Open your Webflow project
2. Go to **Project Settings → Custom Code**
3. In the **Head Code** section, paste:

```html
<script src="https://scripts.tinyconsent.com/api/scripts/YOUR_SCRIPT_ID" async></script>
```

4. Click **Save Changes**
5. **Publish** your site

### Single Page Only

1. Select the page in the Pages panel
2. Click the gear icon for page settings
3. Scroll to **Custom Code**
4. Add the script in the **Inside <head> tag** section

## Step 3: Publish

You must publish your site for the changes to take effect.

## Verify Installation

1. Visit your published site in incognito mode
2. The cookie banner should appear
3. Test the consent flow

## Webflow E-commerce

For Webflow E-commerce sites, TinyConsent works the same way. The banner will appear on all pages including:

- Product pages
- Cart
- Checkout (where allowed by Webflow)

## Common Issues

### Banner Not Showing After Publish

- Wait a few minutes for CDN propagation
- Clear your browser cache
- Try a different browser

### Custom Code Not Saving

- Ensure you have a paid Webflow plan (custom code requires paid plans)
- Check for syntax errors in your code

## Privacy Policy Integration

1. Generate your policy at [tinyconsent.com/privacy-policy-generator](https://tinyconsent.com/privacy-policy-generator)
2. Create a new page in Webflow
3. Add a Rich Text element
4. Paste your privacy policy content
5. Link to it from your footer

## Related Guides

- [Cookie Banner Generator](https://tinyconsent.com/cookie-banner-generator)
- [Privacy Policy Generator](https://tinyconsent.com/privacy-policy-generator)
- [What is a Cookie Banner?](https://tinyconsent.com/what-is-a-cookie-banner)
- [GDPR Requirements](https://tinyconsent.com/gdpr-cookie-requirements)

## Need Help?

Visit [tinyconsent.com](https://tinyconsent.com) for more documentation.

