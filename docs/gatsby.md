# Gatsby Integration Guide

Add TinyConsent to your Gatsby site.

**Full guide**: [tinyconsent.com/cookie-banner-for-gatsby](https://tinyconsent.com/cookie-banner-for-gatsby)

## Step 1: Get Your Script

Generate your script at [tinyconsent.com](https://tinyconsent.com).

## Step 2: Add to gatsby-ssr.js

Create or edit `gatsby-ssr.js` in your project root:

```javascript
import React from 'react';

export const onRenderBody = ({ setHeadComponents }) => {
  setHeadComponents([
    <script
      key="tinyconsent"
      src="https://scripts.tinyconsent.com/api/scripts/YOUR_SCRIPT_ID"
      async
    />,
  ]);
};
```

## Alternative: Using gatsby-browser.js

For client-side only loading:

**gatsby-browser.js**:
```javascript
export const onClientEntry = () => {
  const script = document.createElement('script');
  script.src = 'https://scripts.tinyconsent.com/api/scripts/YOUR_SCRIPT_ID';
  script.async = true;
  document.head.appendChild(script);
};
```

## Using React Helmet

If you use `gatsby-plugin-react-helmet`:

**src/components/Layout.js**:
```jsx
import React from 'react';
import { Helmet } from 'react-helmet';

const Layout = ({ children }) => (
  <>
    <Helmet>
      <script
        src="https://scripts.tinyconsent.com/api/scripts/YOUR_SCRIPT_ID"
        async
      />
    </Helmet>
    {children}
  </>
);

export default Layout;
```

## Verify Installation

1. Run `gatsby develop`
2. Open in incognito mode
3. The cookie banner should appear
4. Also test with `gatsby build && gatsby serve`

## Common Issues

### Banner Not Showing in Development

- Clear localStorage: `localStorage.clear()`
- Use incognito mode
- Restart the dev server after changes to gatsby-ssr.js

### Build Errors

Ensure you're exporting the function correctly:

```javascript
// Correct
export const onRenderBody = ({ setHeadComponents }) => { ... };

// Incorrect
export default function onRenderBody() { ... }
```

## Static Site Generation

TinyConsent works perfectly with Gatsby's static site generation. The script loads client-side after the page hydrates.

## Related Guides

- [Cookie Banner Generator](https://tinyconsent.com/cookie-banner-generator)
- [Privacy Policy Generator](https://tinyconsent.com/privacy-policy-generator)
- [React Integration](./react.md)
- [Script Blocking](./script-blocking.md)

## Need Help?

Visit [tinyconsent.com](https://tinyconsent.com) for more documentation.

