/**
 * Next.js Page Component Example
 * 
 * TinyConsent is loaded in the layout, so all pages automatically
 * have cookie consent functionality.
 */

import Link from 'next/link';

export default function Home() {
  return (
    <main>
      <h1>Welcome to My Next.js App</h1>
      
      <p>
        This app uses TinyConsent for GDPR-compliant cookie consent.
      </p>
      
      <h2>Features</h2>
      <ul>
        <li>Automatic script blocking until consent</li>
        <li>Google Consent Mode v2 integration</li>
        <li>Customizable via dashboard</li>
      </ul>
      
      <h2>Useful Links</h2>
      <ul>
        <li>
          <a href="https://tinyconsent.com/cookie-banner-for-nextjs">
            Next.js Integration Guide
          </a>
        </li>
        <li>
          <a href="https://tinyconsent.com/privacy-policy-generator">
            Privacy Policy Generator
          </a>
        </li>
        <li>
          <a href="https://tinyconsent.com/gdpr-cookie-requirements">
            GDPR Requirements
          </a>
        </li>
      </ul>
      
      <footer>
        <Link href="/privacy-policy">Privacy Policy</Link>
      </footer>
    </main>
  );
}

