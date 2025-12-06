<script lang="ts">
  import { onMount } from 'svelte';
  import { browser } from '$app/environment';
  import { getCounts } from '$lib/grapheme';
  import { fade, fly } from 'svelte/transition';

  let text = '';
  let counts = getCounts(text);
  let copied = false;
  let shareUrl = '';
  let showInfo = true;

  $: counts = getCounts(text);

  function updateUrl() {
    if (!browser) return;
    try {
      const encoded = btoa(encodeURIComponent(text));
      const isNavAnchor = ['#about', '#howto', '#faq'].some(id => location.hash.includes(id));
      const newHash = text ? `#text=${encoded}` : '';
      if (!isNavAnchor && location.hash !== newHash) {
        history.replaceState(null, '', newHash || location.pathname);
      }
      shareUrl = location.href.split('#')[0] + (newHash || '');
    } catch {}
  }

  function loadFromHash() {
    if (!browser) return;
    if (location.hash.startsWith('#text=')) {
      try {
        const encoded = location.hash.slice(6);
        text = decodeURIComponent(atob(encoded));
      } catch {}
    }
    updateUrl();
  }

  function copyResult() {
    if (!browser) return;
    const result = `Text: "${text || '(empty)'}" → Grapheme clusters: ${counts.graphemes} (Code points: ${counts.codePoints} | UTF-16 units: ${counts.codeUnits} | UTF-8 bytes: ${counts.bytes})`;
    navigator.clipboard.writeText(result).then(() => {
      copied = true;
      setTimeout(() => copied = false, 2000);
    });
  }

  onMount(() => {
    loadFromHash();
    window.addEventListener('hashchange', loadFromHash);
    return () => window.removeEventListener('hashchange', loadFromHash);
  });

  $: if (browser) updateUrl();
</script>

<svelte:head>
  <title>Grapheme Cluster Counter – Real Character Count for Unicode Text</title>
  <meta name="description" content="Free, private, 100% accurate character counter. Counts real visible characters (grapheme clusters) in emojis, flags, skin tones, accents, and ZWJ sequences using official Unicode rules." />
  <meta name="keywords" content="grapheme cluster counter, real character count, unicode character counter, emoji length, flag emoji length, ZWJ emoji, Intl.Segmenter" />
  <meta name="author" content="AxelBase" />
  <meta property="og:title" content="Grapheme Cluster Counter – Real Character Count" />
  <meta property="og:description" content="The only truly accurate online tool that counts what humans see as one character — not code points or UTF-16 units." />
  <meta property="og:url" content="https://axelbase.github.io/grapheme-counter" />
  <meta property="og:type" content="website" />
  <meta property="og:image" content="https://axelbase.github.io/grapheme-counter/og-image.jpg" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Grapheme Cluster Counter – Real Character Count" />
  <meta name="twitter:description" content="No servers. No tracking. Just correct Unicode counting." />
  <link rel="canonical" href="https://axelbase.github.io/grapheme-counter" />
</svelte:head>

<section id="home" class="py-5 text-center">
  <div class="container">
    <h1 class="display-4 fw-bold mb-3" style="background: linear-gradient(90deg, var(--ocean-accent), var(--ocean-primary)); -webkit-background-clip: text; -webkit-text-fill-color: transparent;">
      Grapheme Cluster Counter
    </h1>
    <p class="lead text-muted mb-5">The only truly accurate real-character counter for modern Unicode text</p>

    {#if showInfo}
      <div class="alert alert-primary alert-dismissible fade show rounded-4 shadow-sm mb-4" role="alert">
        <strong>How Unicode really works:</strong><br>
        A single visible character (like a family emoji, flag, or accented letter) can be made of many code points, invisible ZWJ joiners, skin-tone modifiers, and combining marks. 
        This is why “Code points” and “UTF-16 units” are often higher than expected — and why only <em>Grapheme clusters</em> represent what humans actually see as one character.
        This tool follows the official Unicode Standard (UAX #29) using <code>Intl.Segmenter</code>.
        <button type="button" class="btn-close" aria-label="Close" on:click={() => showInfo = false}></button>
      </div>
    {/if}

    <textarea
      bind:value={text}
      class="form-control form-control-lg shadow-sm mb-4"
      rows="8"
      placeholder="Paste any text here… man-woman-girl-boy é India flag transgender flag"
      spellcheck="false"
    ></textarea>

    <div class="row g-4 text-center mb-5">
      <div class="col-md-3">
        <div class="glass-card border-primary shadow-sm h-100">
          <div class="card-body py-4">
            <h2 class="display-5 fw-bold text-primary mb-1">{counts.graphemes}</h2>
            <p class="fw-bold mb-0">Grapheme Clusters<br><small class="text-success">What you actually see</small></p>
          </div>
        </div>
      </div>
      <div class="col-md-3">
        <div class="glass-card shadow-sm h-100">
          <div class="card-body py-4">
            <h3 class="fw-bold mb-1">{counts.codePoints}</h3>
            <p class="mb-0">Code Points</p>
          </div>
        </div>
      </div>
      <div class="col-md-3">
        <div class="glass-card shadow-sm h-100">
          <div class="card-body py-4">
            <h3 class="fw-bold mb-1">{counts.codeUnits}</h3>
            <p class="mb-0">UTF-16 Units<br><small>(JS string.length)</small></p>
          </div>
        </div>
      </div>
      <div class="col-md-3">
        <div class="glass-card shadow-sm h-100">
          <div class="card-body py-4">
            <h3 class="fw-bold mb-1">{counts.bytes}</h3>
            <p class="mb-0">UTF-8 Bytes</p>
          </div>
        </div>
      </div>
    </div>

    <button on:click={copyResult} class="btn btn-primary btn-lg px-5 mb-3">
      {#if copied}Copied!{:else}Copy Full Result{/if}
    </button>

    {#if shareUrl}
      <p class="text-muted small mb-0">Share: <code class="text-bg-secondary px-2 py-1 rounded">{shareUrl}</code></p>
    {/if}
  </div>
</section>

<section id="about" class="py-5">
  <div class="container">
    <div class="row justify-content-center">
      <div class="col-lg-9">
        <h2 class="text-center mb-4">About This Tool</h2>
        <div class="glass-card shadow-lg border-0">
          <div class="card-body p-5">
            <p class="lead">The **Grapheme Cluster Counter** is the most accurate online tool for counting real, human-visible characters in Unicode text — including emojis, flags, skin tones, combining marks, and complex ZWJ sequences.</p>
            <p>Most websites and programming languages use `string.length`, which counts UTF-16 code units — a method that has been broken for modern text since 2010. A single flag emoji returns 4, a family emoji returns 11–20, and an accented é returns 2. This tool fixes that.</p>
            <p>We use the official **Unicode Standard Annex #29** via the browser’s built-in `Intl.Segmenter` API — the same engine used by Chrome, Firefox, Safari, and Edge for cursor movement, selection, and deletion. That means our count is identical to what your operating system and apps consider “one character”.</p>
            <p>Unlike other counters, we show you *four* measurements side-by-side so you understand exactly what’s happening under the hood:</p>
            <ul class="list-unstyled">
              <li>**Grapheme clusters** → What humans see (correct for UI, validation, limits)</li>
              <li>**Code points** → Unicode’s atomic units</li>
              <li>**UTF-16 units** → What JavaScript, Java, C#, and .NET see</li>
              <li>**UTF-8 bytes** → What databases and network protocols see</li>
            </ul>
            <p>This tool is 100% client-side. Your text never leaves your browser. No cookies, no analytics, no tracking — ever.</p>
            <p class="mt-4">Built with love by AxelBase in 2025 for developers, writers, product managers, and anyone who has ever been confused by why `"".length === 20`.</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

<section id="howto" class="py-5">
  <div class="container">
    <div class="row justify-content-center">
      <div class="col-lg-9">
        <h2 class="text-center mb-4">How to Use</h2>
        <div class="glass-card shadow-lg border-0">
          <div class="card-body p-5">
            <p class="lead">Using the Grapheme Cluster Counter is simple and instant:</p>
            <ol class="list-group list-group-numbered mb-4">
              <li class="list-group-item">**Paste or type** any text into the box above — supports emojis, flags, skin tones, accents, Devanagari, Arabic, CJK, everything.</li>
              <li class="list-group-item">Watch all four counters update **in real time** as you type.</li>
              <li class="list-group-item">The **blue number** (grapheme clusters) is the correct “real character” count you should use for usernames, tweet limits, form validation, etc.</li>
              <li class="list-group-item">Click **Copy Full Result** to get a formatted line with all four metrics.</li>
              <li class="list-group-item">Share your exact text via the auto-generated link — it pre-fills the box for anyone you send it to.</li>
            </ol>
            <h5>Common Use Cases</h5>
            <ul>
              <li>Checking real character limits on platforms that use grapheme clusters (Twitter/X, Mastodon, Discord)</li>
              <li>Validating username/display name length in apps</li>
              <li>Debugging why a string is longer than expected in JavaScript/Python/Java/etc.</li>
              <li>Teaching Unicode concepts to students and teammates</li>
              <li>Settling arguments about how many characters are in</li>
            </ul>
            <p>**Pro tip:** Bookmark a shared link with your test case — it works forever and stays private.</p>
            <p>No installation. No account. No data collection. Just accurate counting.</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

<section id="faq" class="py-5">
  <div class="container">
    <div class="row justify-content-center">
      <div class="col-lg-9">
        <h2 class="text-center mb-5">Frequently Asked Questions</h2>

        <div class="accordion" id="faqAccordion">
          <div class="accordion-item">
            <h3 class="accordion-header">
              <button class="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#q1">
                Why does the family emoji show 7 code points and 11 UTF-16 units?
              </button>
            </h3>
            <div id="q1" class="accordion-collapse collapse show" data-bs-parent="#faqAccordion">
              <div class="accordion-body">
                The default family emoji (without skin tones) is built from 7 code points: man + ZWJ + woman + ZWJ + girl + ZWJ + boy. Each person emoji uses 2 UTF-16 units, each ZWJ uses 1 → 4×2 + 3×1 = 11 units. This is correct per Unicode 15.1.
              </div>
            </div>
          </div>

          <div class="accordion-item">
            <h3 class="accordion-header">
              <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#q2">
                Is my text private?
              </button>
            </h3>
            <div id="q2" class="accordion-collapse collapse" data-bs-parent="#faqAccordion">
              <div class="accordion-body">
                Yes, 100%. Everything happens in your browser. Nothing is sent anywhere. No cookies, no analytics, no server logs.
              </div>
            </div>
          </div>

          <div class="accordion-item">
            <h3 class="accordion-header">
              <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#q3">
                Why do other tools show different numbers?
              </button>
            </h3>
            <div id="q3" class="accordion-collapse collapse" data-bs-parent="#faqAccordion">
              <div class="accordion-body">
                Most online counters still use `string.length` or outdated libraries. They are simply wrong for modern text. This tool uses the official Unicode standard via `Intl.Segmenter` — the same as modern browsers.
              </div>
            </div>
          </div>

          <div class="accordion-item">
            <h3 class="accordion-header">
              <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#q4">
                Which number should I use for character limits?
              </button>
            </h3>
            <div id="q4" class="accordion-collapse collapse" data-bs-parent="#faqAccordion">
              <div class="accordion-body">
                Use **grapheme clusters**. Twitter/X, Discord, Mastodon, and most modern platforms already do. It’s the only count that matches user expectation.
              </div>
            </div>
          </div>

          <div class="accordion-item">
            <h3 class="accordion-header">
              <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#q5">
                Can I use this commercially?
              </button>
            </h3>
            <div id="q5" class="accordion-collapse collapse" data-bs-parent="#faqAccordion">
              <div class="accordion-body">
                Yes! The tool is open-source (MIT license). Embed it, fork it, use it in products — completely free.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

<style>
  textarea { font-size: 1.2rem; resize:vertical; }
  .accordion-button { font-weight:600; }
  .accordion-body { line-height:1.7; }
  /* Removed custom .card styling to rely on .glass-card */
</style>