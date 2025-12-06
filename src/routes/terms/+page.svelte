<script lang="ts">
  import { base } from '$app/paths';
</script>

<svelte:head>
  <title>Terms & Conditions | Grapheme Cluster Counter</title>
  <meta name="description" content="Terms of use for the free, open-source Grapheme Cluster Counter — a client-side Unicode text analysis tool." />
  <meta property="og:title" content="Terms & Conditions | Grapheme Cluster Counter" />
  <meta property="og:description" content="Simple, fair terms for using this completely free and private character counting tool." />
  <meta property="og:url" content="{base}/terms" />
  <meta property="og:type" content="website" />
  <meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<div class="container fade-in post-layout">
  <div class="breadcrumbs">
    <a href="{base}/">Home</a>
    <span>/</span>
    <p>Terms & Conditions</p>
  </div>

  <article class="prose">
    <h1>Terms & Conditions</h1>
    <p class="post-meta">Effective Date: December 6, 2025</p>

    <p>By using the <strong>Grapheme Cluster Counter</strong> (“the Tool”), you agree to these Terms & Conditions. The Tool is a free, open-source, client-side web utility that counts grapheme clusters, code points, UTF-16 units, and UTF-8 bytes in any text you enter.</p>

    <h2>1. Nature of the Service</h2>
    <p>The Tool runs entirely in your browser. <strong>No data is transmitted</strong> to any server. You may use it for personal, educational, or commercial purposes without restriction.</p>

    <h2>2. License</h2>
    <p>The Tool is released under the <strong>MIT License</strong>. You are free to:</p>
    <ul>
      <li>Use it on any website or device</li>
      <li>Copy, modify, or fork the source code</li>
      <li>Distribute modified versions</li>
      <li>Use it commercially</li>
    </ul>
    <p>Attribution is appreciated but not required.</p>

    <h2>3. No Warranty</h2>
    <p>The Tool is provided “as is” without any warranties, express or implied. While we strive for accuracy using the official Unicode Standard and browser APIs, <em>we do not guarantee 100% correctness in every possible edge case</em>. Use at your own risk.</p>

    <h2>4. Limitation of Liability</h2>
    <p>In no event shall the authors be liable for any damages arising from the use or inability to use the Tool, even if advised of the possibility of such damage.</p>

    <h2>5. Acceptable Use</h2>
    <p>You agree not to use the Tool to:</p>
    <ul>
      <li>Violate any laws or regulations</li>
      <li>Attempt to overload or attack the hosting infrastructure (GitHub Pages)</li>
      <li>Misrepresent the Tool’s output as legally binding in regulated contexts without verification</li>
    </ul>

    <h2>6. Changes to Terms</h2>
    <p>We may update these terms at any time. Continued use after changes constitutes acceptance of the new terms.</p>

    <h2>7. Governing Law</h2>
    <p>These terms are governed by the laws of common sense and the open web.</p>

    <p class="italic-note"><strong>Simple, fair, and open — just like the tool itself.</strong></p>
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