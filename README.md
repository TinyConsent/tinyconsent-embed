# TinyConsent Embed

[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](https://opensource.org/licenses/MIT)
[![Website](https://img.shields.io/badge/Website-tinyconsent.com-blue)](https://tinyconsent.com)

The official documentation and examples for embedding TinyConsent cookie consent banners on any website.

## What is TinyConsent?

[TinyConsent](https://tinyconsent.com) is a lightweight cookie consent solution that helps websites comply with GDPR, CCPA, and other privacy regulations. Generate your banner at [tinyconsent.com/cookie-banner-generator](https://tinyconsent.com/cookie-banner-generator).

## Quick Start

### 1. Get Your Script

Visit [tinyconsent.com](https://tinyconsent.com) to generate your personalized cookie banner script.

### 2. Add to Your Website

Add this single line to your website's `<head>` section:

```html
<script src="https://scripts.tinyconsent.com/api/scripts/YOUR_SCRIPT_ID" async></script>
```

That's it! Your cookie banner will automatically appear and handle user consent.

## Installation Methods

### HTML (Any Website)

```html
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>My Website</title>
  
  <!-- TinyConsent Cookie Banner -->
  <script src="https://scripts.tinyconsent.com/api/scripts/YOUR_SCRIPT_ID" async></script>
</head>
<body>
  <!-- Your content -->
</body>
</html>
```

### WordPress

See our [WordPress Integration Guide](./docs/wordpress.md) or visit [tinyconsent.com/cookie-banner-for-wordpress](https://tinyconsent.com/cookie-banner-for-wordpress).

### React / Next.js

See our [React Integration Guide](./docs/react.md) or visit [tinyconsent.com/cookie-banner-for-react](https://tinyconsent.com/cookie-banner-for-react).

### Other Frameworks

- [Shopify](./docs/shopify.md) | [tinyconsent.com/cookie-banner-for-shopify](https://tinyconsent.com/cookie-banner-for-shopify)
- [Webflow](./docs/webflow.md) | [tinyconsent.com/cookie-banner-for-webflow](https://tinyconsent.com/cookie-banner-for-webflow)
- [Wix](./docs/wix.md) | [tinyconsent.com/cookie-banner-for-wix](https://tinyconsent.com/cookie-banner-for-wix)
- [Squarespace](./docs/squarespace.md) | [tinyconsent.com/cookie-banner-for-squarespace](https://tinyconsent.com/cookie-banner-for-squarespace)
- [Vue.js](./docs/vue.md) | [tinyconsent.com/cookie-banner-for-vue](https://tinyconsent.com/cookie-banner-for-vue)
- [Gatsby](./docs/gatsby.md) | [tinyconsent.com/cookie-banner-for-gatsby](https://tinyconsent.com/cookie-banner-for-gatsby)

## Features

- ✅ **One-line installation** - Just add a script tag
- ✅ **GDPR & CCPA compliant** - Blocks scripts until consent is given
- ✅ **Google Consent Mode v2** - Automatic integration with GA4 and Google Ads
- ✅ **Lightweight** - Under 5KB initial load
- ✅ **Customizable** - Colors, text, position via dashboard
- ✅ **No dependencies** - Works with any framework

## How It Works

1. **Banner Display**: When a user visits your site, TinyConsent displays a consent banner
2. **Script Blocking**: Non-essential scripts are blocked until the user consents
3. **Consent Storage**: User preferences are stored locally and respected on return visits
4. **Google Consent Mode**: Consent status is automatically signaled to Google services

## Configuration

All configuration is done through your [TinyConsent Dashboard](https://tinyconsent.com/dashboard). No code changes required.

### Customization Options

- Banner position (bottom, top, corner)
- Colors and branding
- Consent categories (necessary, analytics, marketing)
- Button text and labels
- Privacy policy link

## Troubleshooting

### Banner Not Appearing

1. Check that the script tag is in the `<head>` section
2. Verify your script ID is correct
3. Check browser console for errors
4. Ensure no ad blockers are interfering

### Scripts Not Being Blocked

1. Ensure tracking scripts are loaded AFTER the TinyConsent script
2. Check that scripts use standard patterns (gtag, fbq, etc.)
3. Review the [Script Blocking Guide](./docs/script-blocking.md)

### Need Help?

- Visit [tinyconsent.com](https://tinyconsent.com) for documentation
- Check our [FAQ](https://tinyconsent.com/cookie-banner-generator)
- Read about [cookie banner requirements](https://tinyconsent.com/cookie-banner-requirements)

## Documentation

| Guide | Description |
|-------|-------------|
| [Quick Start](./docs/quickstart.md) | Get started in 60 seconds |
| [WordPress](./docs/wordpress.md) | WordPress-specific instructions |
| [React](./docs/react.md) | React and Next.js integration |
| [Script Blocking](./docs/script-blocking.md) | How script blocking works |
| [Google Consent Mode](./docs/google-consent-mode.md) | GA4 and Google Ads integration |
| [Troubleshooting](./docs/troubleshooting.md) | Common issues and solutions |

## Related Resources

- [Cookie Banner Generator](https://tinyconsent.com/cookie-banner-generator) - Generate your banner
- [Privacy Policy Generator](https://tinyconsent.com/privacy-policy-generator) - Create a privacy policy
- [What is a Cookie Banner?](https://tinyconsent.com/what-is-a-cookie-banner) - Learn the basics
- [GDPR Cookie Requirements](https://tinyconsent.com/gdpr-cookie-requirements) - Compliance guide
- [CCPA Cookie Requirements](https://tinyconsent.com/ccpa-cookie-requirements) - California compliance

## License

MIT License - see [LICENSE](./LICENSE) for details.

## Links

- **Website**: [tinyconsent.com](https://tinyconsent.com)
- **Generator**: [tinyconsent.com/cookie-banner-generator](https://tinyconsent.com/cookie-banner-generator)
- **Dashboard**: [tinyconsent.com/dashboard](https://tinyconsent.com/dashboard)
- **Privacy Policy Generator**: [tinyconsent.com/privacy-policy-generator](https://tinyconsent.com/privacy-policy-generator)

