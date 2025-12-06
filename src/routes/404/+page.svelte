<script lang="ts">
  import { base } from '$app/paths';
</script>

<svelte:head>
  <title>404 — Page Not Found | Grapheme Cluster Counter</title>
  <meta name="description" content="The page you're looking for doesn't exist. Return to the accurate Unicode character counter." />
  <meta name="robots" content="noindex" />
  <meta property="og:title" content="404 — Page Not Found | Grapheme Cluster Counter" />
  <meta property="og:description" content="Oops! The page doesn't exist. Come back to count real characters correctly." />
  <meta property="og:url" content="{base}/404" />
  <meta property="og:type" content="website" />
  <meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<div class="container fade-in post-layout">
  <div class="breadcrumbs">
    <a href="{base}/">Home</a>
    <span>/</span>
    <p>404 Not Found</p>
  </div>

  <article class="prose text-center">
    <h1 class="display-4 fw-bold mb-4">404 — Page Not Found</h1>

    <p class="lead text-muted mb-5">
      Sorry — the page you're looking for doesn't exist or has been moved.
    </p>

    <div class="mb-5">
      <p class="text-muted">
        But don’t worry — the <strong>Grapheme Cluster Counter</strong> is still here and ready to count your text <em>accurately</em>.
      </p>
    </div>

    <h2 class="h4 fw-semibold mb-4">Where would you like to go?</h2>

    <div class="row g-4 justify-content-center mb-5">
      <div class="col-md-6 col-lg-4">
        <a href="{base}/" class="btn btn-primary btn-lg w-100">
          Back to Home
        </a>
      </div>
      <div class="col-md-6 col-lg-4">
        <a href="{base}/#howto" class="btn btn-outline-primary btn-lg w-100">
          How to Use
        </a>
      </div>
      <div class="col-md-6 col-lg-4">
        <a href="{base}/blog" class="btn btn-outline-primary btn-lg w-100">
          Read the Blog
        </a>
      </div>
    </div>

    <h2 class="h5 fw-semibold mb-3">Quick Links</h2>
    <ul class="list-unstyled d-inline-block text-start">
      <li><a href="{base}/">Grapheme Cluster Counter</a></li>
      <li><a href="{base}/blog">Blog — Unicode Insights</a></li>
      <li><a href="{base}/privacy">Privacy Policy</a></li>
      <li><a href="{base}/terms">Terms & Conditions</a></li>
    </ul>

    <p class="italic-note mt-5">
      <strong>Still lost?</strong> Just go back home — the counter is always ready.
    </p>
  </article>
</div>

<style>
  .post-layout {
    max-width: 900px;
    padding: 4rem 1rem;
    margin: 0 auto;
    min-height: 80vh;
    display: flex;
    flex-direction: column;
    justify-content: center;
  }

  .breadcrumbs {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    margin-bottom: 2rem;
    font-size: 0.95rem;
    color: #6c757d;
  }

  .breadcrumbs a {
    color: #0d6efd;
    text-decoration: none;
  }

  .breadcrumbs a:hover {
    text-decoration: underline;
  }

  .prose {
    line-height: 1.8;
  }

  .prose h1 {
    font-size: 4rem;
    color: #0d6efd;
  }

  .prose a {
    color: #0d6efd;
    font-weight: 500;
  }

  .prose a:hover {
    text-decoration: underline;
  }

  .italic-note {
    font-style: italic;
    color: #6c757d;
    font-size: 1.1rem;
  }
</style>