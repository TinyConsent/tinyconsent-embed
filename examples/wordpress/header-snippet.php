<?php
/**
 * WordPress Header Snippet for TinyConsent
 * 
 * If you prefer to edit your theme's header.php directly,
 * add this code right after the opening <head> tag.
 * 
 * Get your script at: https://tinyconsent.com
 * Full guide: https://tinyconsent.com/cookie-banner-for-wordpress
 */
?>
<head>
  <meta charset="<?php bloginfo('charset'); ?>">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  
  <!-- TinyConsent Cookie Banner - Add this line -->
  <script src="https://scripts.tinyconsent.com/api/scripts/YOUR_SCRIPT_ID" async></script>
  
  <?php wp_head(); ?>
</head>

