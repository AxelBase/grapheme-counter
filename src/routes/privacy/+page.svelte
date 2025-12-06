<script lang="ts">
  import { base } from '$app/paths';
</script>

<svelte:head>
  <title>Privacy Policy | Grapheme Cluster Counter</title>
  <meta name="description" content="We collect nothing. Your text never leaves your browser. Full privacy policy for the Grapheme Cluster Counter." />
  <meta property="og:title" content="Privacy Policy | Grapheme Cluster Counter" />
  />
  <meta property="og:description" content="Zero data collection. 100% client-side. Your text is never sent anywhere." />
  <meta property="og:url" content="{base}/privacy" />
  <meta property="og:type" content="website" />
  <meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<div class="container fade-in post-layout">
  <div class="breadcrumbs">
    <a href="{base}/">Home</a>
    <span>/</span>
    <p>Privacy Policy</p>
  </div>

  <article class="prose">
    <h1>Privacy Policy</h1>
    <p class="post-meta">Effective Date: December 6, 2025</p>

    <p>Welcome to the <strong>Grapheme Cluster Counter</strong>, a completely client-side web tool that counts real human-perceived characters in Unicode text. <strong>We do not collect, store, transmit, or process any personal data — ever.</strong> This Privacy Policy explains our ironclad commitment to your privacy.</p>

    <h2>1. Zero Data Collection</h2>
    <p>This tool runs entirely in your browser using JavaScript. When you paste or type text:</p>
    <ul>
      <li><strong>Nothing is sent to any server</strong> — not ours, not anyone else’s</li>
      <li>No IP addresses are logged</li>
      <li>No browser fingerprints are collected</li>
      <li>No usage statistics are recorded</li>
      <li>No cookies, localStorage, or IndexedDB entries are created beyond the current session</li>
    </ul>
    <p>Your text, including emojis, flags, skin tones, and private messages, <em>never leaves your device</em>.</p>

    <h2>2. How the Tool Works</h2>
    <p>All counting happens locally using the browser’s built-in <code>Intl.Segmenter</code> API and native JavaScript functions. Features such as:</p>
    <ul>
      <li>Real-time character counting</li>
      <li>Copy to clipboard</li>
      <li>Shareable links (via URL hash)</li>
    </ul>
    <p>are performed exclusively on your device. Even when you share a link, only a base64-encoded version of your text is placed in the URL — no server ever sees it.</p>

    <h2>3. Third-Party Services</h2>
    <p>We do not use:</p>
    <ul>
      <li>Analytics (Google, Plausible, Umami, etc.)</li>
      <li>Advertising networks</li>
      <li>External fonts that track users</li>
      <li>CDNs that log requests</li>
    </ul>
    <p>Bootstrap CSS and JS are loaded from jsDelivr (a privacy-respecting CDN), but no tracking occurs.</p>

    <h2>4. Security & Responsibility</h2>
    <p>Since no data reaches us, we cannot lose it, leak it, or sell it. You remain in full control. We recommend using the tool over HTTPS (which GitHub Pages provides by default) and keeping your browser updated.</p>

    <h2>5. Children’s Privacy</h2>
    <p>This tool is safe for all ages and collects no data from children or anyone else.</p>

    <h2>6. Changes to This Policy</h2>
    <p>If this policy ever changes (extremely unlikely), the tool remains client-side), the new version will be posted here with an updated effective date.</p>

    <p class="italic-note"><strong>Your text belongs to you — always.</strong> Thank you for trusting a truly private tool.</p>
  </article>
</div>

<style>
  .post-layout { max-width:800px; padding:2rem 1rem 4rem; margin:0 auto; }
  .breadcrumbs { display:flex; align-items:center; gap:0.5rem; margin-bottom:1.5rem; font-size:0.9rem; color:var(--text-secondary); }
  .breadcrumbs a { color:var(--accent-secondary); text-decoration:none; }
  .breadcrumbs a:hover { text-decoration:underline; }
  .breadcrumbs p { margin:0; color:var(--text-primary); font-weight:500; }
  .prose { line-height:1.8; }
  .prose .post-meta { color:var(--text-secondary); font-size:0.9rem; margin-bottom:2rem; border-bottom:1px solid var(--border-color); padding-bottom:1rem; }
  .prose h1, .prose h2 { color:var(--accent-secondary); }
  .prose h1 { font-size:2.5rem; margin-bottom:0.5rem; }
  .prose h2 { margin-top:2.5rem; border-bottom:1px solid var(--secondary-bg); padding-bottom:0.5rem; }
  .prose p { color:var(--text-primary); margin-bottom:1.25rem; }
  .prose ul { padding-left:1.5rem; margin:1.5rem 0; }
  .prose ul li { margin-bottom:0.75rem; position:relative; padding-left:0.5rem; }
  .prose ul li::marker { color:var(--accent-primary); }
  .prose .italic-note { font-style:italic; color:var(--text-secondary); text-align:center; margin-top:3rem; font-size:1.1rem; }
</style>