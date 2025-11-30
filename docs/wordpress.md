# WordPress Integration Guide

Add TinyConsent to your WordPress site in minutes.

**Full guide**: [tinyconsent.com/cookie-banner-for-wordpress](https://tinyconsent.com/cookie-banner-for-wordpress)

## Method 1: Theme Header (Recommended)

### Step 1: Get Your Script

Generate your script at [tinyconsent.com](https://tinyconsent.com).

### Step 2: Edit Theme Header

1. Go to **Appearance → Theme File Editor**
2. Select `header.php` from the right sidebar
3. Find the `<head>` section
4. Add your TinyConsent script:

```php
<head>
  <meta charset="<?php bloginfo('charset'); ?>">
  
  <!-- TinyConsent Cookie Banner -->
  <script src="https://scripts.tinyconsent.com/api/scripts/YOUR_SCRIPT_ID" async></script>
  
  <?php wp_head(); ?>
</head>
```

### Step 3: Save Changes

Click **Update File** to save.

## Method 2: Using a Plugin

If you prefer not to edit theme files, use a plugin like "Insert Headers and Footers":

1. Install and activate "Insert Headers and Footers" plugin
2. Go to **Settings → Insert Headers and Footers**
3. Paste your script in the "Scripts in Header" box:

```html
<script src="https://scripts.tinyconsent.com/api/scripts/YOUR_SCRIPT_ID" async></script>
```

4. Save changes

## Method 3: Child Theme (Best for Updates)

For themes that update frequently, use a child theme:

**functions.php**:
```php
<?php
// Add TinyConsent cookie banner
function add_tinyconsent_script() {
    echo '<script src="https://scripts.tinyconsent.com/api/scripts/YOUR_SCRIPT_ID" async></script>';
}
add_action('wp_head', 'add_tinyconsent_script', 1);
```

## Verify Installation

1. Visit your website in a private/incognito window
2. The cookie banner should appear
3. Check browser console for any errors

## Common Issues

### Banner Not Showing

- Clear any caching plugins (WP Super Cache, W3 Total Cache, etc.)
- Check if a security plugin is blocking external scripts
- Verify the script ID is correct

### Conflicts with Other Plugins

If you have another cookie plugin installed:
1. Deactivate the conflicting plugin
2. Clear your cache
3. Test TinyConsent

## Recommended Plugins to Pair With

- **Yoast SEO** - For adding your [privacy policy](https://tinyconsent.com/privacy-policy-generator) link
- **WP Super Cache** - Works well with TinyConsent

## Related Guides

- [Privacy Policy Generator](https://tinyconsent.com/privacy-policy-generator)
- [GDPR Cookie Requirements](https://tinyconsent.com/gdpr-cookie-requirements)
- [What is a Cookie Banner?](https://tinyconsent.com/what-is-a-cookie-banner)
- [Cookie Banner Generator](https://tinyconsent.com/cookie-banner-generator)

## Need Help?

Visit [tinyconsent.com](https://tinyconsent.com) for more documentation and support.

