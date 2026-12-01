/* ترازپرداز — مدیریت وب‌اپ (PWA): نصب روی گوشی/دسکتاپ، آفلاین و میان‌برها */

const PWAManager = {
  deferredPrompt: null,

  init(appInstance) {
    this.registerServiceWorker();
    this.bindInstallPrompt(appInstance);
    this.bindConnectivityEvents(appInstance);
    this.handleUrlShortcuts(appInstance);
  },

  registerServiceWorker() {
    if (!('serviceWorker' in navigator)) return;
    if (window.location.protocol !== 'http:' && window.location.protocol !== 'https:') return;

    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {
        /* Service Worker unavailable in current environment */
      });
    });
  },

  bindInstallPrompt(appInstance) {
    const installBtn = document.getElementById('pwaInstallBtn');

    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      this.deferredPrompt = e;
      if (installBtn) installBtn.style.display = 'inline-flex';
    });

    installBtn?.addEventListener('click', async () => {
      if (!this.deferredPrompt) return;
      this.deferredPrompt.prompt();
      const { outcome } = await this.deferredPrompt.userChoice;
      this.deferredPrompt = null;
      if (outcome === 'accepted') {
        installBtn.style.display = 'none';
        appInstance?.showToast('وب‌اپ ترازپرداز با موفقیت نصب شد.', 'success');
      }
    });

    window.addEventListener('appinstalled', () => {
      this.deferredPrompt = null;
      if (installBtn) installBtn.style.display = 'none';
    });
  },

  bindConnectivityEvents(appInstance) {
    window.addEventListener('offline', () => {
      appInstance?.showToast('اتصال اینترنت قطع شد؛ برنامه به‌صورت آفلاین فعال است.', 'warning');
    });
    window.addEventListener('online', () => {
      appInstance?.showToast('اتصال اینترنت مجدداً برقرار شد.', 'success');
    });
  },

  handleUrlShortcuts(appInstance) {
    const params = new URLSearchParams(window.location.search);
    const action = params.get('action');
    const tab = params.get('tab');
    if (action === 'sale') {
      appInstance?.openQuickInvoice('sale');
    } else if (action === 'purchase') {
      appInstance?.openQuickInvoice('purchase');
    } else if (tab && TAB_META[tab]) {
      appInstance?.switchTab(tab);
    }
  }
};
