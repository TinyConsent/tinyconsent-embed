# Wix Integration Guide

Add TinyConsent to your Wix website.

**Full guide**: [tinyconsent.com/cookie-banner-for-wix](https://tinyconsent.com/cookie-banner-for-wix)

## Step 1: Get Your Script

Generate your script at [tinyconsent.com](https://tinyconsent.com).

## Step 2: Add Custom Code

### Using Wix Settings

1. Go to your Wix Dashboard
2. Click **Settings** in the left menu
3. Select **Custom Code** under Advanced
4. Click **+ Add Custom Code**
5. Paste your script:

```html
<script src="https://scripts.tinyconsent.com/api/scripts/YOUR_SCRIPT_ID" async></script>
```

6. Configure:
   - **Name**: TinyConsent Cookie Banner
   - **Add Code to Pages**: All pages
   - **Place Code in**: Head
7. Click **Apply**

### Using Wix Editor

1. Open your site in the Wix Editor
2. Click **Settings** (gear icon)
3. Select **Custom Code**
4. Follow the same steps as above

## Step 3: Publish

Publish your site to see the changes live.

## Verify Installation

1. Visit your published site in incognito mode
2. The cookie banner should appear
3. Test accept/reject functionality

## Wix Premium Required

Note: Adding custom code requires a Wix Premium plan. Free Wix sites cannot add custom scripts.

## Disable Wix's Built-in Cookie Banner

If you're using TinyConsent, disable Wix's built-in cookie notice:

1. Go to **Settings → Privacy & Cookies**
2. Turn off the built-in cookie banner
3. Save changes

## Common Issues

### Banner Not Appearing

- Ensure you have a Premium plan
- Check that the code is set to load in the Head
- Verify it's applied to All pages
- Clear browser cache

### Conflicts with Wix Apps

Some Wix apps include cookie functionality. Disable them to avoid conflicts.

## Privacy Policy

1. Generate at [tinyconsent.com/privacy-policy-generator](https://tinyconsent.com/privacy-policy-generator)
2. Create a new page in Wix
3. Add a Text element and paste your policy
4. Add the page to your site menu or footer

## Related Guides

- [Cookie Banner Generator](https://tinyconsent.com/cookie-banner-generator)
- [Privacy Policy Generator](https://tinyconsent.com/privacy-policy-generator)
- [Do I Need a Cookie Banner?](https://tinyconsent.com/do-i-need-a-cookie-banner)
- [Cookie Laws Explained](https://tinyconsent.com/cookie-laws-explained)

## Need Help?

Visit [tinyconsent.com](https://tinyconsent.com) for more documentation.

