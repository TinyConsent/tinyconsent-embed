# Quick Start Guide

Get TinyConsent running on your website in under 60 seconds.

## Step 1: Generate Your Script

Visit [tinyconsent.com](https://tinyconsent.com) and enter your email to generate a personalized cookie banner script.

## Step 2: Copy Your Script Tag

After generation, you'll receive a script tag like this:

```html
<script src="https://scripts.tinyconsent.com/api/scripts/abc123" async></script>
```

## Step 3: Add to Your Website

Paste the script tag into your website's `<head>` section:

```html
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>My Website</title>
  
  <!-- TinyConsent Cookie Banner - Add this line -->
  <script src="https://scripts.tinyconsent.com/api/scripts/YOUR_SCRIPT_ID" async></script>
  
  <!-- Your other head elements -->
</head>
<body>
  <!-- Your content -->
</body>
</html>
```

## Step 4: Done!

Your cookie banner will now appear automatically when users visit your site.

## What Happens Next

1. **First Visit**: Users see the consent banner
2. **User Choice**: They can accept all, reject non-essential, or customize
3. **Consent Stored**: Their preference is saved locally
4. **Return Visits**: Banner doesn't show again (unless they clear cookies)
5. **Script Blocking**: Non-essential scripts only run after consent

## Customization

All customization is done through your [TinyConsent Dashboard](https://tinyconsent.com/dashboard):

- Change colors to match your brand
- Adjust banner position
- Edit button text
- Configure consent categories
- Link to your privacy policy

No code changes needed for customization!

## Next Steps

- [Add a Privacy Policy](https://tinyconsent.com/privacy-policy-generator)
- [Learn about GDPR requirements](https://tinyconsent.com/gdpr-cookie-requirements)
- [Understand script blocking](./script-blocking.md)
- [Set up Google Consent Mode](./google-consent-mode.md)

## Need Help?

- [Troubleshooting Guide](./troubleshooting.md)
- [FAQ](https://tinyconsent.com/cookie-banner-generator)
- [What is a Cookie Banner?](https://tinyconsent.com/what-is-a-cookie-banner)

