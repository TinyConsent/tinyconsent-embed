# Vue.js Integration Guide

Add TinyConsent to your Vue.js application.

**Full guide**: [tinyconsent.com/cookie-banner-for-vue](https://tinyconsent.com/cookie-banner-for-vue)

## Vue 3 (Vite)

### Step 1: Get Your Script

Generate your script at [tinyconsent.com](https://tinyconsent.com).

### Step 2: Add to index.html

**index.html**:
```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    
    <!-- TinyConsent Cookie Banner -->
    <script src="https://scripts.tinyconsent.com/api/scripts/YOUR_SCRIPT_ID" async></script>
    
    <title>My Vue App</title>
  </head>
  <body>
    <div id="app"></div>
    <script type="module" src="/src/main.ts"></script>
  </body>
</html>
```

## Vue 2 (Vue CLI)

**public/index.html**:
```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width,initial-scale=1.0">
    
    <!-- TinyConsent Cookie Banner -->
    <script src="https://scripts.tinyconsent.com/api/scripts/YOUR_SCRIPT_ID" async></script>
    
    <title>My Vue App</title>
  </head>
  <body>
    <div id="app"></div>
  </body>
</html>
```

## Nuxt.js

### Nuxt 3

**nuxt.config.ts**:
```typescript
export default defineNuxtConfig({
  app: {
    head: {
      script: [
        {
          src: 'https://scripts.tinyconsent.com/api/scripts/YOUR_SCRIPT_ID',
          async: true
        }
      ]
    }
  }
});
```

### Nuxt 2

**nuxt.config.js**:
```javascript
export default {
  head: {
    script: [
      {
        src: 'https://scripts.tinyconsent.com/api/scripts/YOUR_SCRIPT_ID',
        async: true
      }
    ]
  }
};
```

## Verify Installation

1. Run your development server (`npm run dev`)
2. Open in incognito mode
3. The cookie banner should appear
4. Check browser console for errors

## TypeScript Support

TinyConsent works with TypeScript out of the box. No additional configuration needed.

## Common Issues

### Banner Not Appearing in Dev Mode

- Clear localStorage: `localStorage.clear()`
- Use incognito mode
- Check the script ID is correct

### SSR/SSG Considerations

TinyConsent loads client-side only. It's compatible with:
- Nuxt SSR
- Nuxt Static Generation
- Vue SSR

## Related Guides

- [Cookie Banner Generator](https://tinyconsent.com/cookie-banner-generator)
- [Privacy Policy Generator](https://tinyconsent.com/privacy-policy-generator)
- [Google Consent Mode](./google-consent-mode.md)
- [Script Blocking](./script-blocking.md)

## Need Help?

Visit [tinyconsent.com](https://tinyconsent.com) for more documentation.

