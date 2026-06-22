let deferredInstallPrompt = null;

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredInstallPrompt = e;
  const banner = document.getElementById('install-banner');
  if (banner && !localStorage.getItem('install-dismissed')) {
    banner.classList.remove('hidden');
  }
});

window.addEventListener('appinstalled', () => {
  deferredInstallPrompt = null;
  document.getElementById('install-banner')?.classList.add('hidden');
});

document.addEventListener('DOMContentLoaded', () => {
  const installBtn = document.getElementById('install-btn');
  const dismissBtn = document.getElementById('install-dismiss');
  const banner = document.getElementById('install-banner');

  installBtn?.addEventListener('click', async () => {
    if (!deferredInstallPrompt) {
      alert('To install on Android:\n\n1. Open this page in Chrome\n2. Tap the menu (⋮)\n3. Select "Install app" or "Add to Home screen"');
      return;
    }
    deferredInstallPrompt.prompt();
    await deferredInstallPrompt.userChoice;
    deferredInstallPrompt = null;
    banner?.classList.add('hidden');
  });

  dismissBtn?.addEventListener('click', () => {
    banner?.classList.add('hidden');
    localStorage.setItem('install-dismissed', '1');
  });

  if (window.matchMedia('(display-mode: standalone)').matches) {
    banner?.classList.add('hidden');
  }
});