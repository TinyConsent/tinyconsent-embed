# React & Next.js Integration Guide

Add TinyConsent to your React or Next.js application.

**Full guide**: [tinyconsent.com/cookie-banner-for-react](https://tinyconsent.com/cookie-banner-for-react)

## Next.js (App Router)

### Step 1: Get Your Script

Generate your script at [tinyconsent.com](https://tinyconsent.com).

### Step 2: Add to Layout

**app/layout.tsx**:
```tsx
import Script from 'next/script';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <Script
          src="https://scripts.tinyconsent.com/api/scripts/YOUR_SCRIPT_ID"
          strategy="afterInteractive"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
```

## Next.js (Pages Router)

**pages/_app.tsx**:
```tsx
import Script from 'next/script';
import type { AppProps } from 'next/app';

export default function App({ Component, pageProps }: AppProps) {
  return (
    <>
      <Script
        src="https://scripts.tinyconsent.com/api/scripts/YOUR_SCRIPT_ID"
        strategy="afterInteractive"
      />
      <Component {...pageProps} />
    </>
  );
}
```

Or in **pages/_document.tsx**:
```tsx
import { Html, Head, Main, NextScript } from 'next/document';

export default function Document() {
  return (
    <Html>
      <Head>
        <script
          src="https://scripts.tinyconsent.com/api/scripts/YOUR_SCRIPT_ID"
          async
        />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
```

## Create React App

**public/index.html**:
```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    
    <!-- TinyConsent Cookie Banner -->
    <script src="https://scripts.tinyconsent.com/api/scripts/YOUR_SCRIPT_ID" async></script>
    
    <title>My React App</title>
  </head>
  <body>
    <div id="root"></div>
  </body>
</html>
```

## Vite React

**index.html**:
```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    
    <!-- TinyConsent Cookie Banner -->
    <script src="https://scripts.tinyconsent.com/api/scripts/YOUR_SCRIPT_ID" async></script>
    
    <title>My Vite App</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

## Script Loading Strategies

### Next.js Script Strategies

- `afterInteractive` (recommended) - Loads after page becomes interactive
- `beforeInteractive` - Loads before page hydration
- `lazyOnload` - Loads during idle time

```tsx
<Script
  src="https://scripts.tinyconsent.com/api/scripts/YOUR_SCRIPT_ID"
  strategy="afterInteractive"
/>
```

## TypeScript Support

TinyConsent works seamlessly with TypeScript. No additional type definitions needed.

## Server-Side Rendering (SSR)

TinyConsent is designed to work with SSR frameworks. The script loads client-side and doesn't affect server rendering.

## Testing

1. Run your development server
2. Open in a private/incognito window
3. The banner should appear
4. Check browser console for any errors

## Common Issues

### Hydration Warnings

If you see hydration warnings, ensure the script is loaded consistently:

```tsx
// Use Next.js Script component instead of <script> tag
import Script from 'next/script';
```

### Banner Not Appearing in Development

- Clear localStorage: `localStorage.clear()`
- Use incognito mode
- Check if the script ID is correct

## Related Guides

- [Next.js Cookie Banner Guide](https://tinyconsent.com/cookie-banner-for-nextjs)
- [Privacy Policy Generator](https://tinyconsent.com/privacy-policy-generator)
- [Google Consent Mode](./google-consent-mode.md)
- [Script Blocking](./script-blocking.md)

## Need Help?

Visit [tinyconsent.com](https://tinyconsent.com) for more documentation.

