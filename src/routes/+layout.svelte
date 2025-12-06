<script lang="ts">
  import '../app.css';
  import { base } from '$app/paths';
  import { slide } from 'svelte/transition';
  import { onMount } from 'svelte';

  // --- Buy Me A Coffee Logic ---
  const paypalUsername = 'AxelLab427'; 
  const donationAmounts = [1, 3, 5, 10];
  let isDropdownOpen = false;

  function toggleDropdown() { isDropdownOpen = !isDropdownOpen; }
  function closeDropdown() { isDropdownOpen = false; }

  function clickOutside(node: HTMLElement) {
    const handleClick = (event: MouseEvent) => {
      if (node && !node.contains(event.target as Node)) {
        node.dispatchEvent(new CustomEvent('click_outside'));
      }
    };
    document.addEventListener('click', handleClick, true);
    return {
      destroy() { document.removeEventListener('click', handleClick, true); }
    };
  }

  // --- Theme Logic ---
  let isDarkMode = false;

  function toggleTheme() {
    isDarkMode = !isDarkMode;
    const theme = isDarkMode ? 'dark' : 'light';
    document.body.setAttribute('data-bs-theme', theme);
  }

  onMount(() => {
    // Check system preference or default to light
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
       // Optional: Uncomment next line if you want to auto-detect dark mode
       // toggleTheme(); 
    }
  });
</script>

<header class="fixed-top p-3 w-100" style="pointer-events: none; z-index: 1040;">
  <nav class="container glass rounded-pill px-4 py-2 d-flex justify-content-between align-items-center shadow-sm"
       style="pointer-events: auto; max-width: 1320px;">
    
    <div class="d-flex align-items-center gap-3">
      <a href="{base}/" class="d-flex align-items-center gap-2 logo-group text-decoration-none">
        <img src="{base}/AxelLab-Logo.ico" alt="Logo" class="navbar-brand-logo" />
        <span class="fw-bold fs-5 brand-text">AxelBase</span>
      </a>

      <div class="position-relative ms-2 ms-md-3" use:clickOutside on:click_outside={closeDropdown}>
        <button class="btn btn-coffee d-flex align-items-center gap-2" on:click={toggleDropdown}>
          <i class="bi bi-cup-hot-fill coffee-icon"></i>
          <span class="d-none d-sm-inline">Buy me a coffee</span>
        </button>

        {#if isDropdownOpen}
          <div class="dropdown-menu-custom glass" transition:slide={{ duration: 300 }}>
            {#each donationAmounts as amount}
              <a href="https://paypal.me/{paypalUsername}/{amount}" target="_blank" rel="noopener noreferrer" 
                 on:click={closeDropdown} class="donation-link">
                ${amount}
              </a>
            {/each}
          </div>
        {/if}
      </div>
    </div>

    <div class="d-flex align-items-center gap-2">
      <ul class="nav d-none d-lg-flex align-items-center gap-1 m-0">
        <li><a class="nav-link-custom" href="{base}/">Home</a></li>
        <li><a class="nav-link-custom" href="{base}/#about">About</a></li>
        <li><a class="nav-link-custom" href="{base}/#faq">FAQ</a></li>
        <li><a class="nav-link-custom" href="{base}/blog">Blog</a></li>
      </ul>

      <button class="btn btn-theme-toggle ms-2" on:click={toggleTheme} aria-label="Toggle Dark Mode">
        {#if isDarkMode}
          <i class="bi bi-moon-stars-fill text-info"></i>
        {:else}
          <i class="bi bi-sun-fill text-warning"></i>
        {/if}
      </button>

      <button 
        class="btn d-lg-none border-0" 
        type="button" 
        data-bs-toggle="collapse" 
        data-bs-target="#mobileNav"
        aria-label="Toggle navigation menu"
      >
        <i class="bi bi-grid-fill fs-3" style="color: var(--ocean-primary);"></i>
      </button>
    </div>
  </nav>
</header>

<main class="container py-4" style="margin-top: 80px;">
  <slot />
</main>

<footer class="glass border-top py-3 mt-auto">
  <div class="container d-flex flex-column flex-sm-row justify-content-between align-items-center small text-muted">
    <span>&copy; {new Date().getFullYear()} AxelBase Grapheme Cluster Counter</span>
    <div class="d-flex gap-3 mt-2 mt-sm-0">
      <a href="{base}/privacy" class="footer-link">Privacy</a>
      <a href="{base}/terms" class="footer-link">Terms</a>
    </div>
  </div>
</footer>

<style>
  /* Logo */
  .navbar-brand-logo { height: 32px; width: auto; transition: transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275); }
  .logo-group:hover .navbar-brand-logo { transform: rotate(15deg) scale(1.1); }
  .brand-text { color: var(--color-text-main); letter-spacing: -0.5px; }

  /* Nav Links */
  .nav-link-custom { position: relative; padding: 0.5rem 1rem; color: var(--color-text-muted); font-weight: 600; transition: color 0.3s; }
  .nav-link-custom:hover { color: var(--ocean-accent); }
  .nav-link-custom::after { content: ''; position: absolute; width: 0; height: 3px; bottom: 0; left: 50%; background-color: var(--ocean-accent); transition: all 0.3s ease; transform: translateX(-50%); border-radius: 2px; }
  .nav-link-custom:hover::after { width: 60%; }

  /* Coffee Button */
  .btn-coffee { background: linear-gradient(135deg, #FFD700, #ffb300); color: #1D334A; font-weight: 700; border: none; padding: 0.4rem 1.2rem; box-shadow: 0 4px 10px rgba(255,215,0,0.3); border-radius: 50px; }
  .btn-coffee:hover { transform: translateY(-2px); box-shadow: 0 6px 15px rgba(255,215,0,0.5); }
  .coffee-icon { animation: steam 3s infinite ease-out; }
  
  /* Dropdown */
  .dropdown-menu-custom { position: absolute; top: 120%; left: 0; min-width: 120px; padding: 0.5rem; border-radius: 16px; display: flex; flex-direction: column; overflow: hidden; }
  .donation-link { padding: 8px; text-align: center; border-radius: 10px; font-weight: bold; color: var(--ocean-primary); transition: background 0.2s; }
  .donation-link:hover { background: rgba(255,255,255,0.5); color: var(--ocean-accent); }

  /* Theme Toggle */
  .btn-theme-toggle {
    width: 40px; height: 40px; display: flex; align-items: center; justify-content: center;
    background: rgba(255,255,255,0.2); border: 1px solid var(--glass-border); border-radius: 50%;
  }
  .btn-theme-toggle:hover { background: rgba(255,255,255,0.4); transform: rotate(15deg); }

  /* Footer */
  .footer-link { color: var(--color-text-muted); transition: color 0.2s; }
  .footer-link:hover { color: var(--ocean-accent); }

  @keyframes steam { 0% { opacity: 0; transform: translateY(0); } 50% { opacity: 1; transform: translateY(-3px); } 100% { opacity: 0; transform: translateY(-6px); } }
</style>