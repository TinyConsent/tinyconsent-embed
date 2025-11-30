/**
 * React Example with TinyConsent
 * 
 * For React apps, add the TinyConsent script to your index.html
 * or use the Next.js Script component.
 * 
 * Get your script at: https://tinyconsent.com
 */

import React from 'react';

function App() {
  return (
    <div className="app">
      <header>
        <h1>My React App</h1>
      </header>
      
      <main>
        <p>
          This React app uses TinyConsent for cookie consent management.
        </p>
        
        <h2>How to Add TinyConsent to React</h2>
        <ol>
          <li>
            Generate your script at{' '}
            <a href="https://tinyconsent.com">tinyconsent.com</a>
          </li>
          <li>
            Add the script to your <code>public/index.html</code>
          </li>
          <li>That's it!</li>
        </ol>
        
        <h2>Resources</h2>
        <ul>
          <li>
            <a href="https://tinyconsent.com/cookie-banner-for-react">
              React Integration Guide
            </a>
          </li>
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
        </ul>
      </main>
      
      <footer>
        <a href="/privacy-policy">Privacy Policy</a>
      </footer>
    </div>
  );
}

export default App;

