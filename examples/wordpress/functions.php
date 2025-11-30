<?php
/**
 * WordPress TinyConsent Integration
 * 
 * Add this code to your theme's functions.php file
 * or create a simple plugin.
 * 
 * Get your script at: https://tinyconsent.com
 * Full guide: https://tinyconsent.com/cookie-banner-for-wordpress
 */

/**
 * Add TinyConsent cookie banner script to head
 */
function tinyconsent_add_script() {
    // Replace YOUR_SCRIPT_ID with your actual script ID from TinyConsent
    echo '<script src="https://scripts.tinyconsent.com/api/scripts/YOUR_SCRIPT_ID" async></script>';
}
add_action('wp_head', 'tinyconsent_add_script', 1);

/**
 * Optional: Add privacy policy link to footer
 */
function tinyconsent_footer_link() {
    // Replace YOUR_POLICY_ID with your policy ID from TinyConsent
    // Generate at: https://tinyconsent.com/privacy-policy-generator
    echo '<p class="privacy-link"><a href="https://tinyconsent.com/api/privacy-policies/YOUR_POLICY_ID/display">Privacy Policy</a></p>';
}
// Uncomment to enable:
// add_action('wp_footer', 'tinyconsent_footer_link');

