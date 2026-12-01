/* ترازپرداز - سامانه هوشمند انبار و حسابداری */

const STORAGE_KEY = 'tarazpardaz_data_v2';
const THEME_KEY = 'tarazpardaz_theme';
const SIDEBAR_KEY = 'tarazpardaz_sidebar_collapsed';
const UNIT_KEY = 'tarazpardaz_currency_unit';

const TAB_META = {
  dashboard: { title: 'نمای کلی', subtitle: 'خلاصه وضعیت امروز انبار و حساب‌های شما' },
  inventory: { title: 'انبار و کالاها', subtitle: 'مدیریت موجودی انبارها، نقطه سفارش و کاردکس' },
  invoices: { title: 'خرید و فروش', subtitle: 'صدور سریع فاکتور با به‌روزرسانی خودکار انبار و خزانه' },
  accounting: { title: 'صندوق و بانک', subtitle: 'گردش حساب‌های بانکی، صندوق و اسناد دریافت و پرداخت' },
  contacts: { title: 'مشتریان و همکاران', subtitle: 'پیگیری طلب‌ها، بدهی‌ها و تسویه حساب یک‌کلیکی' },
  reports: { title: 'گزارش سود و تراز', subtitle: 'صورت سود و زیان دوره و ارزش‌گذاری موجودی انبار' },
  settings: { title: 'تنظیمات', subtitle: 'شخصی‌سازی مشخصات فروشگاه، قواعد انبار و ظاهر برنامه' }
};

/* Unified Modern SVG Icon Set (1.8px rounded strokes) */
const ICONS = {
  sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>',
  moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/><path d="M19 3v4"/><path d="M21 5h-4"/></svg>',
  wallet: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/></svg>',
  trendUp: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m22 7-8.5 8.5-5-5L2 17"/><path d="M16 7h6v6"/></svg>',
  package: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z"/><path d="M12 22V12"/><path d="m3.3 7 7.703 4.734a2 2 0 0 0 1.994 0L20.7 7"/></svg>',
  alert: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4"/><path d="M12 17h.01"/></svg>',
  chevronDown: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="16" height="16"><path d="m6 9 6 6 6-6"/></svg>',
  check: '<svg class="custom-select-option-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>',
  trash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" width="15" height="15"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>',
  qr: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" width="15" height="15"><rect width="5" height="5" x="3" y="3" rx="1"/><rect width="5" height="5" x="16" y="3" rx="1"/><rect width="5" height="5" x="3" y="16" rx="1"/><path d="M21 16h-3a2 2 0 0 0-2 2v3"/><path d="M21 21v.01"/><path d="M12 7v3a2 2 0 0 1-2 2H7"/><path d="M3 12h.01"/><path d="M12 3h.01"/><path d="M12 16v.01"/><path d="M16 12h1"/><path d="M21 12v.01"/><path d="M12 21v-1"/></svg>'
};

function getDefaultData() {
  return {
    warehouses: ['انبار مرکزی', 'انبار فروشگاه'],
    products: [
      { id: 1, sku: 'PRD-101', barcode: '6261010001014', name: 'لپ‌تاپ لنوو ThinkPad E15', category: 'تجهیزات الکترونیک', warehouse: 'انبار مرکزی', unit: 'دستگاه', buyPrice: 38500000, sellPrice: 44000000, stock: 12, minStock: 5 },
      { id: 2, sku: 'PRD-102', barcode: '6261010001021', name: 'مانیتور ۲۴ اینچ دل IPS', category: 'تجهیزات الکترونیک', warehouse: 'انبار فروشگاه', unit: 'عدد', buyPrice: 8200000, sellPrice: 9800000, stock: 4, minStock: 6 },
      { id: 3, sku: 'PRD-103', barcode: '6261010001038', name: 'کیبورد مکانیکال لاجیتک', category: 'لوازم جانبی', warehouse: 'انبار فروشگاه', unit: 'عدد', buyPrice: 2400000, sellPrice: 3100000, stock: 25, minStock: 8 },
      { id: 4, sku: 'PRD-104', barcode: '6261010001045', name: 'پرینتر لیزری اچ‌پی M404', category: 'ماشین‌های اداری', warehouse: 'انبار مرکزی', unit: 'دستگاه', buyPrice: 14500000, sellPrice: 17200000, stock: 2, minStock: 4 },
      { id: 5, sku: 'PRD-105', barcode: '6261010001052', name: 'کابل شبکه Cat6 بسته ۱۰۰ متری', category: 'تجهیزات شبکه', warehouse: 'انبار مرکزی', unit: 'بسته', buyPrice: 1800000, sellPrice: 2350000, stock: 0, minStock: 5 },
      { id: 6, sku: 'PRD-106', barcode: '6261010001069', name: 'هارد اکسترنال ۲ ترابایت وسترن', category: 'ذخیره‌سازی', warehouse: 'انبار فروشگاه', unit: 'عدد', buyPrice: 3900000, sellPrice: 4650000, stock: 16, minStock: 5 }
    ],
    contacts: [
      { id: 1, code: 'CNT-01', name: 'شرکت فناوری پارس گستر', type: 'customer', phone: '021-88776655', balance: 18500000 },
      { id: 2, code: 'CNT-02', name: 'فروشگاه دیجیتال آریا', type: 'customer', phone: '09123456789', balance: 0 },
      { id: 3, code: 'CNT-03', name: 'بازرگانی قطعات نگین', type: 'supplier', phone: '021-66554433', balance: -24000000 },
      { id: 4, code: 'CNT-04', name: 'تجهیزات اداری سپهر', type: 'supplier', phone: '09129876543', balance: -6500000 }
    ],
    accounts: [
      { id: 'bank_mellat', name: 'بانک ملت - حساب جاری', balance: 248500000 },
      { id: 'bank_saman', name: 'بانک سامان - حساب عملیاتی', balance: 134200000 },
      { id: 'cash_box', name: 'صندوق تنخواه فروشگاه', balance: 18750000 }
    ],
    invoices: [
      {
        id: 1001,
        number: 'INV-1405-1001',
        type: 'sale',
        contactId: 1,
        date: '1405/08/18',
        items: [
          { productId: 1, name: 'لپ‌تاپ لنوو ThinkPad E15', qty: 2, price: 44000000 },
          { productId: 3, name: 'کیبورد مکانیکال لاجیتک', qty: 4, price: 3100000 }
        ],
        subtotal: 100400000,
        discount: 2400000,
        taxRate: 10,
        grandTotal: 107800000,
        paymentStatus: 'paid',
        accountId: 'bank_mellat',
        note: 'تحویل در محل مشتری'
      },
      {
        id: 1002,
        number: 'INV-1405-1002',
        type: 'purchase',
        contactId: 3,
        date: '1405/08/20',
        items: [
          { productId: 2, name: 'مانیتور ۲۴ اینچ دل IPS', qty: 5, price: 8200000 },
          { productId: 6, name: 'هارد اکسترنال ۲ ترابایت وسترن', qty: 6, price: 3900000 }
        ],
        subtotal: 64400000,
        discount: 0,
        taxRate: 10,
        grandTotal: 70840000,
        paymentStatus: 'paid',
        accountId: 'bank_saman',
        note: 'خرید دوره‌ای انبار مرکزی'
      }
    ],
    transactions: [
      { id: 1, docNo: 'DOC-501', date: '1405/08/18', type: 'income', category: 'فروش کالا و خدمات', desc: 'دریافت وجه فاکتور INV-1405-1001', accountId: 'bank_mellat', contactId: 1, amount: 107800000 },
      { id: 2, docNo: 'DOC-502', date: '1405/08/20', type: 'expense', category: 'خرید کالا و مواد', desc: 'پرداخت وجه فاکتور INV-1405-1002', accountId: 'bank_saman', contactId: 3, amount: 70840000 },
      { id: 3, docNo: 'DOC-503', date: '1405/08/21', type: 'expense', category: 'اجاره و قبوض', desc: 'پرداخت اجاره دفتر آبان‌ماه', accountId: 'bank_mellat', contactId: null, amount: 18000000 },
      { id: 4, docNo: 'DOC-504', date: '1405/08/22', type: 'income', category: 'تسویه حساب مشتری', desc: 'واریزی بخشی از بدهی شرکت پارس گستر', accountId: 'bank_mellat', contactId: 1, amount: 25000000 },
      { id: 5, docNo: 'DOC-505', date: '1405/08/23', type: 'expense', category: 'حمل و نقل و لجستیک', desc: 'هزینه ارسال مرسولات مشتریان', accountId: 'cash_box', contactId: null, amount: 2450000 }
    ],
    stockMovements: [
      { id: 1, date: '1405/08/18', productName: 'لپ‌تاپ لنوو ThinkPad E15', warehouse: 'انبار مرکزی', type: 'out', qty: 2, stockAfter: 12, note: 'فاکتور فروش INV-1405-1001' },
      { id: 2, date: '1405/08/20', productName: 'مانیتور ۲۴ اینچ دل IPS', warehouse: 'انبار فروشگاه', type: 'in', qty: 5, stockAfter: 4, note: 'فاکتور خرید INV-1405-1002' },
      { id: 3, date: '1405/08/22', productName: 'پرینتر لیزری اچ‌پی M404', warehouse: 'انبار مرکزی', type: 'out', qty: 1, stockAfter: 2, note: 'حواله مصرف داخلی دفتر' }
    ],
    monthlyChart: [
      { month: 'خرداد', income: 145000000, expense: 98000000 },
      { month: 'تیر', income: 172000000, expense: 112000000 },
      { month: 'مرداد', income: 164000000, expense: 105000000 },
      { month: 'شهریور', income: 198000000, expense: 128000000 },
      { month: 'مهر', income: 215000000, expense: 134000000 },
      { month: 'آبان', income: 132800000, expense: 91290000 }
    ],
    settings: {
      companyName: 'فروشگاه نمونه پارس',
      businessType: 'فروشگاهی / بازرگانی',
      fiscalYear: '۱۴۰۵',
      companyPhone: '021-88001122',
      economicCode: '',
      companyAddress: 'تهران، خیابان ولیعصر، برج فناوری',
      defaultTax: 10,
      costingMethod: 'moving_avg',
      preventNegativeStock: true
    }
  };
}

const app = {
  data: null,
  currentTab: 'dashboard',
  currencyUnit: 'toman', // 'toman' | 'rial'
  invoiceTypeFilter: 'all',
  accountingTypeFilter: 'all',
  contactTypeFilter: 'all',
  touchStartX: null,
  activeCustomSelect: null,
  customSelectPortal: null,

  init() {
    this.loadData();
    this.initTheme();
    this.initCurrencyUnit();
    this.initSidebar();
    this.initMobileQuickMenu();
    this.initCustomSelects();
    this.bindEvents();
    this.setCurrentDate();
    this.renderAll();
    this.syncAllCustomSelects();
  },

  loadData() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      this.data = saved ? JSON.parse(saved) : getDefaultData();
      if (!Array.isArray(this.data.warehouses) || !this.data.warehouses.length) {
        this.data.warehouses = ['انبار مرکزی', 'انبار فروشگاه'];
      }
      this.data.products.forEach((p, idx) => {
        if (!p.warehouse) p.warehouse = this.data.warehouses[0];
        if (!p.barcode) p.barcode = `626101000${String(101 + idx).padStart(3, '0')}`;
      });
      if (!this.data.settings) {
        this.data.settings = getDefaultData().settings;
      } else if (this.data.settings.companyName === 'ترازپرداز') {
        this.data.settings.companyName = 'فروشگاه نمونه پارس';
      }
    } catch {
      this.data = getDefaultData();
    }
  },

  saveData() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(this.data));
  },

  /* Currency Formatting (Base stored in Toman, optional Rial display x10) */
  initCurrencyUnit() {
    const saved = localStorage.getItem(UNIT_KEY);
    this.currencyUnit = saved === 'rial' ? 'rial' : 'toman';
    this.updateCurrencyUnitLabel();
  },

  toggleCurrencyUnit() {
    this.setCurrencyUnit(this.currencyUnit === 'toman' ? 'rial' : 'toman');
  },

  setCurrencyUnit(unit) {
    this.currencyUnit = unit === 'rial' ? 'rial' : 'toman';
    localStorage.setItem(UNIT_KEY, this.currencyUnit);
    this.updateCurrencyUnitLabel();
    this.renderAll();
    this.recalcInvoiceTotals();
    this.showToast(`واحد نمایش مبالغ به «${this.currencyUnit === 'rial' ? 'ریال' : 'تومان'}» تغییر یافت.`, 'success');
  },

  updateCurrencyUnitLabel() {
    const label = document.getElementById('currencyUnitLabel');
    if (label) label.textContent = this.currencyUnit === 'rial' ? 'ریال' : 'تومان';
  },

  toDisplayAmount(tomanAmount) {
    const val = Number(tomanAmount || 0);
    return this.currencyUnit === 'rial' ? val * 10 : val;
  },

  formatNumber(num) {
    return Number(num || 0).toLocaleString('fa-IR');
  },

  formatMoney(tomanAmount) {
    return this.formatNumber(this.toDisplayAmount(tomanAmount));
  },

  formatCurrency(tomanAmount) {
    const unitLabel = this.currencyUnit === 'rial' ? 'ریال' : 'تومان';
    return `${this.formatMoney(tomanAmount)} ${unitLabel}`;
  },

  formatCurrencyHTML(tomanAmount) {
    const unitLabel = this.currencyUnit === 'rial' ? 'ریال' : 'تومان';
    return `<span class="money-val"><span>${this.formatMoney(tomanAmount)}</span><span class="money-unit">${unitLabel}</span></span>`;
  },

  getNiceChartScale(rawMax, intervals = 4) {
    if (!rawMax || rawMax <= 0) return { niceMax: 4, ticks: [4, 3, 2, 1, 0] };
    const rawStep = rawMax / intervals;
    const magnitude = Math.pow(10, Math.floor(Math.log10(rawStep)));
    const normalized = rawStep / magnitude;
    const niceSteps = [1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10];
    const chosen = niceSteps.find((s) => s >= normalized) || 10;
    const niceStep = chosen * magnitude;
    const niceMax = niceStep * intervals;
    const ticks = [];
    for (let i = intervals; i >= 0; i--) {
      ticks.push(Math.round(niceStep * i));
    }
    return { niceMax, ticks };
  },

  formatCompactMoney(tomanAmount, fullUnit = false) {
    const val = this.toDisplayAmount(tomanAmount);
    const abs = Math.abs(val);
    if (abs >= 1e9) {
      const n = (val / 1e9).toFixed(abs >= 1e10 ? 0 : 1).replace(/\.0$/, '');
      return `${Number(n).toLocaleString('fa-IR')} میلیارد`;
    }
    if (abs >= 1e6) {
      const n = (val / 1e6).toFixed(abs >= 1e8 ? 0 : 1).replace(/\.0$/, '');
      return `${Number(n).toLocaleString('fa-IR')} ${fullUnit ? 'میلیون' : 'م'}`;
    }
    if (abs >= 1e3) {
      return `${Math.round(val / 1e3).toLocaleString('fa-IR')} ${fullUnit ? 'هزار' : 'هـ'}`;
    }
    return this.formatNumber(val);
  },

  getTodayPersian() {
    try {
      return new Intl.DateTimeFormat('fa-IR-u-nu-latn', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit'
      }).format(new Date());
    } catch {
      return '1405/08/23';
    }
  },

  setCurrentDate() {
    const el = document.getElementById('currentDateDisplay');
    if (!el) return;
    try {
      el.textContent = new Intl.DateTimeFormat('fa-IR', {
        weekday: 'long',
        month: 'long',
        day: 'numeric'
      }).format(new Date());
    } catch {
      el.textContent = '۱۴۰۵/۰۸/۲۳';
    }
  },

  /* Theme */
  initTheme() {
    if (localStorage.getItem(THEME_KEY) === 'dark') {
      document.body.classList.add('dark-mode');
    }
    this.updateThemeIcon();
  },

  toggleTheme() {
    const nextTheme = document.body.classList.contains('dark-mode') ? 'light' : 'dark';
    this.setTheme(nextTheme);
  },

  setTheme(mode) {
    const isDark = mode === 'dark';
    document.body.classList.toggle('dark-mode', isDark);
    localStorage.setItem(THEME_KEY, isDark ? 'dark' : 'light');
    this.updateThemeIcon();
    this.syncSettingsControls();
  },

  updateThemeIcon() {
    const btn = document.getElementById('themeToggleBtn');
    if (!btn) return;
    const isDark = document.body.classList.contains('dark-mode');
    btn.innerHTML = isDark ? ICONS.sun : ICONS.moon;
  },

  /* Sidebar Open / Close */
  initSidebar() {
    const sidebar = document.getElementById('sidebar');
    const collapseBtn = document.getElementById('sidebarCollapseBtn');
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileCloseBtn = document.getElementById('sidebarCloseBtn');
    const overlay = document.getElementById('sidebarOverlay');

    if (!sidebar) return;

    if (localStorage.getItem(SIDEBAR_KEY) === 'true' && window.innerWidth > 992) {
      sidebar.classList.add('collapsed');
      if (collapseBtn) collapseBtn.setAttribute('aria-expanded', 'false');
    }

    collapseBtn?.addEventListener('click', () => {
      const isCollapsed = sidebar.classList.toggle('collapsed');
      localStorage.setItem(SIDEBAR_KEY, String(isCollapsed));
      collapseBtn.setAttribute('aria-expanded', String(!isCollapsed));
    });

    mobileMenuBtn?.addEventListener('click', () => {
      if (sidebar.classList.contains('open')) {
        this.closeMobileSidebar();
      } else {
        this.openMobileSidebar();
      }
    });

    mobileCloseBtn?.addEventListener('click', () => this.closeMobileSidebar());
    overlay?.addEventListener('click', () => this.closeMobileSidebar());

    sidebar.addEventListener('touchstart', (e) => {
      this.touchStartX = e.touches[0].clientX;
    }, { passive: true });

    sidebar.addEventListener('touchend', (e) => {
      if (this.touchStartX === null) return;
      const diffX = e.changedTouches[0].clientX - this.touchStartX;
      if (diffX > 65 && sidebar.classList.contains('open')) {
        this.closeMobileSidebar();
      }
      this.touchStartX = null;
    }, { passive: true });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 992) {
        this.closeMobileSidebar();
      }
    });
  },

  openMobileSidebar() {
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('sidebarOverlay');
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    sidebar?.classList.add('open');
    overlay?.classList.add('active');
    document.body.classList.add('sidebar-open');
    mobileMenuBtn?.setAttribute('aria-expanded', 'true');
  },

  closeMobileSidebar() {
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('sidebarOverlay');
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    sidebar?.classList.remove('open');
    overlay?.classList.remove('active');
    document.body.classList.remove('sidebar-open');
    mobileMenuBtn?.setAttribute('aria-expanded', 'false');
  },

  /* Unified Quick Create Dropdown */
  initMobileQuickMenu() {
    const btn = document.getElementById('mobileQuickBtn');
    const menu = document.getElementById('mobileQuickMenu');
    if (!btn || !menu) return;

    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      this.closeCustomSelect();
      const isOpen = menu.classList.toggle('open');
      btn.setAttribute('aria-expanded', String(isOpen));
    });

    document.addEventListener('click', (e) => {
      if (!e.target.closest('#mobileQuickWrap')) {
        this.closeMobileQuickMenu();
      }
    });
  },

  closeMobileQuickMenu() {
    const btn = document.getElementById('mobileQuickBtn');
    const menu = document.getElementById('mobileQuickMenu');
    menu?.classList.remove('open');
    btn?.setAttribute('aria-expanded', 'false');
  },

  /* Custom Select Dropdown System */
  initCustomSelects() {
    if (!this.customSelectPortal) {
      const portal = document.createElement('div');
      portal.className = 'custom-select-portal';
      portal.setAttribute('role', 'listbox');
      document.body.appendChild(portal);
      this.customSelectPortal = portal;
    }

    this.upgradeAllSelects();

    document.addEventListener('click', (e) => {
      if (
        this.activeCustomSelect &&
        !this.activeCustomSelect.wrapper.contains(e.target) &&
        !this.customSelectPortal.contains(e.target)
      ) {
        this.closeCustomSelect();
      }
    });

    window.addEventListener('resize', () => this.closeCustomSelect());
    document.addEventListener('scroll', (e) => {
      if (this.activeCustomSelect && e.target !== this.customSelectPortal) {
        this.positionCustomSelectPortal(this.activeCustomSelect.trigger);
      }
    }, true);

    document.addEventListener('reset', () => {
      setTimeout(() => this.syncAllCustomSelects(), 0);
    });
  },

  upgradeAllSelects(root = document) {
    root.querySelectorAll('select.form-select').forEach((sel) => this.upgradeSelect(sel));
  },

  upgradeSelect(selectEl) {
    if (!selectEl || selectEl.dataset.csUpgraded === 'true') return;
    selectEl.dataset.csUpgraded = 'true';

    const wrapper = document.createElement('div');
    wrapper.className = 'custom-select';

    const trigger = document.createElement('button');
    trigger.type = 'button';
    trigger.className = 'custom-select-trigger';
    trigger.setAttribute('aria-haspopup', 'listbox');
    trigger.setAttribute('aria-expanded', 'false');
    trigger.innerHTML = `
      <span class="custom-select-value"></span>
      <span class="custom-select-chevron" aria-hidden="true">${ICONS.chevronDown}</span>
    `;

    selectEl.parentNode.insertBefore(wrapper, selectEl);
    wrapper.appendChild(selectEl);
    wrapper.appendChild(trigger);
    selectEl.classList.add('cs-native-hidden');
    selectEl.tabIndex = -1;

    const syncLabel = () => {
      const selectedOpt = selectEl.options[selectEl.selectedIndex];
      const valSpan = trigger.querySelector('.custom-select-value');
      if (valSpan) {
        valSpan.textContent = selectedOpt ? selectedOpt.textContent : 'انتخاب کنید...';
      }
    };

    selectEl._csSync = syncLabel;
    syncLabel();
    selectEl.addEventListener('change', syncLabel);

    const observer = new MutationObserver(() => syncLabel());
    observer.observe(selectEl, { childList: true, subtree: true, attributes: true });

    trigger.addEventListener('click', (e) => {
      e.stopPropagation();
      this.closeMobileQuickMenu();
      if (this.activeCustomSelect?.select === selectEl) {
        this.closeCustomSelect();
      } else {
        this.openCustomSelect(selectEl, wrapper, trigger);
      }
    });

    trigger.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        if (this.activeCustomSelect?.select !== selectEl) {
          this.openCustomSelect(selectEl, wrapper, trigger);
        }
      }
    });
  },

  openCustomSelect(selectEl, wrapper, trigger) {
    this.closeCustomSelect();
    const portal = this.customSelectPortal;
    if (!portal) return;

    portal.innerHTML = '';
    Array.from(selectEl.options).forEach((opt) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'custom-select-option' + (opt.selected ? ' selected' : '');
      btn.setAttribute('role', 'option');
      btn.setAttribute('aria-selected', String(opt.selected));
      btn.innerHTML = `
        <span>${opt.textContent}</span>
        ${ICONS.check}
      `;
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (selectEl.value !== opt.value) {
          selectEl.value = opt.value;
          selectEl.dispatchEvent(new Event('change', { bubbles: true }));
        }
        if (selectEl._csSync) selectEl._csSync();
        this.closeCustomSelect();
        trigger.focus();
      });
      portal.appendChild(btn);
    });

    wrapper.classList.add('open');
    trigger.setAttribute('aria-expanded', 'true');
    portal.classList.add('open');
    this.activeCustomSelect = { select: selectEl, wrapper, trigger };
    this.positionCustomSelectPortal(trigger);
  },

  positionCustomSelectPortal(trigger) {
    const portal = this.customSelectPortal;
    if (!portal || !trigger) return;

    const rect = trigger.getBoundingClientRect();
    const menuWidth = Math.max(rect.width, 175);
    const spaceBelow = window.innerHeight - rect.bottom - 12;
    const spaceAbove = rect.top - 12;
    const portalHeight = Math.min(portal.scrollHeight || 220, 260);

    portal.style.width = `${Math.min(menuWidth, window.innerWidth - 20)}px`;

    let left = rect.right - Math.min(menuWidth, window.innerWidth - 20);
    if (left < 10) left = 10;
    if (left + portal.offsetWidth > window.innerWidth - 10) {
      left = Math.max(10, window.innerWidth - portal.offsetWidth - 10);
    }
    portal.style.left = `${left}px`;

    if (spaceBelow < portalHeight && spaceAbove > spaceBelow) {
      portal.style.top = `${Math.max(10, rect.top - portalHeight - 6)}px`;
    } else {
      portal.style.top = `${rect.bottom + 6}px`;
    }
  },

  closeCustomSelect() {
    if (!this.activeCustomSelect) return;
    this.activeCustomSelect.wrapper.classList.remove('open');
    this.activeCustomSelect.trigger.setAttribute('aria-expanded', 'false');
    this.customSelectPortal?.classList.remove('open');
    this.activeCustomSelect = null;
  },

  syncAllCustomSelects() {
    this.upgradeAllSelects();
    document.querySelectorAll('select.form-select').forEach((sel) => {
      if (sel._csSync) sel._csSync();
    });
  },

  /* Events */
  bindEvents() {
    document.querySelectorAll('.nav-item[data-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.switchTab(btn.dataset.tab);
        if (window.innerWidth <= 992) {
          this.closeMobileSidebar();
        }
      });
    });

    document.getElementById('themeToggleBtn')?.addEventListener('click', () => this.toggleTheme());
    document.getElementById('currencyUnitBtn')?.addEventListener('click', () => this.toggleCurrencyUnit());
    document.getElementById('exportBackupBtn')?.addEventListener('click', () => this.exportBackup());
    document.getElementById('importBackupInput')?.addEventListener('change', (e) => this.importBackup(e));

    document.getElementById('inventorySearch')?.addEventListener('input', () => this.renderInventory());
    document.getElementById('inventoryWarehouseFilter')?.addEventListener('change', () => this.renderInventory());
    document.getElementById('inventoryCategoryFilter')?.addEventListener('change', () => this.renderInventory());
    document.getElementById('inventoryStockFilter')?.addEventListener('change', () => this.renderInventory());

    document.getElementById('invoiceSearch')?.addEventListener('input', () => this.renderInvoices());
    document.getElementById('accountingSearch')?.addEventListener('input', () => this.renderAccounting());
    document.getElementById('contactSearch')?.addEventListener('input', () => this.renderContacts());

    document.getElementById('productForm')?.addEventListener('submit', (e) => this.handleProductSubmit(e));
    document.getElementById('stockMovementForm')?.addEventListener('submit', (e) => this.handleStockMovementSubmit(e));
    document.getElementById('transactionForm')?.addEventListener('submit', (e) => this.handleTransactionSubmit(e));
    document.getElementById('contactForm')?.addEventListener('submit', (e) => this.handleContactSubmit(e));
    document.getElementById('invoiceForm')?.addEventListener('submit', (e) => this.handleInvoiceSubmit(e));
    document.getElementById('settingsBusinessForm')?.addEventListener('submit', (e) => this.handleSettingsBusinessSubmit(e));
    document.getElementById('addWarehouseForm')?.addEventListener('submit', (e) => this.handleAddWarehouse(e));
    document.getElementById('accountForm')?.addEventListener('submit', (e) => this.handleAccountSubmit(e));
    document.getElementById('manualScanForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = document.getElementById('manualBarcodeInput')?.value.trim();
      if (val) this.handleScannedCode(val);
    });

    // Prevent hardware barcode scanner Enter key from submitting productForm prematurely
    document.getElementById('prodBarcode')?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        this.showToast('بارکد در فرم ثبت شد.', 'success');
      }
    });

    document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) this.closeModal(backdrop.id);
      });
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (this.activeCustomSelect) {
          this.closeCustomSelect();
          return;
        }
        this.closeMobileSidebar();
        this.closeMobileQuickMenu();
        document.querySelectorAll('.modal-backdrop.open').forEach((m) => this.closeModal(m.id));
      }
    });
  },

  switchTab(tabName) {
    const meta = TAB_META[tabName];
    if (!meta) return;
    this.currentTab = tabName;
    this.closeCustomSelect();

    document.querySelectorAll('.nav-item[data-tab]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.tab === tabName);
    });
    document.querySelectorAll('.tab-panel').forEach((panel) => {
      panel.classList.toggle('active', panel.id === `tab-${tabName}`);
    });

    const titleEl = document.getElementById('pageTitle');
    const subEl = document.getElementById('pageSubtitle');
    if (titleEl) titleEl.textContent = meta.title;
    if (subEl) subEl.textContent = meta.subtitle;

    window.scrollTo({ top: 0, behavior: 'smooth' });
  },

  /* Inventory Sub-tab Switcher */
  switchInventoryView(view) {
    document.querySelectorAll('[data-inv-view]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.invView === view);
    });
    const prodEl = document.getElementById('invViewProducts');
    const movEl = document.getElementById('invViewMovements');
    if (prodEl) prodEl.style.display = view === 'products' ? 'block' : 'none';
    if (movEl) movEl.style.display = view === 'movements' ? 'block' : 'none';
  },

  /* Segmented Pill Filters */
  setInvoiceFilter(val, btnEl) {
    this.invoiceTypeFilter = val;
    document.querySelectorAll('#invoiceFilterPills .seg-btn').forEach((b) => b.classList.remove('active'));
    btnEl?.classList.add('active');
    this.renderInvoices();
  },

  setAccountingFilter(val, btnEl) {
    this.accountingTypeFilter = val;
    document.querySelectorAll('#accountingFilterPills .seg-btn').forEach((b) => b.classList.remove('active'));
    btnEl?.classList.add('active');
    this.renderAccounting();
  },

  setContactFilter(val, btnEl) {
    this.contactTypeFilter = val;
    document.querySelectorAll('#contactFilterPills .seg-btn').forEach((b) => b.classList.remove('active'));
    btnEl?.classList.add('active');
    this.renderContacts();
  },

  /* Modals */
  openModal(id) {
    const modal = document.getElementById(id);
    if (!modal) return;

    if (id === 'stockMovementModal') {
      this.populateProductSelect('moveProductId');
    } else if (id === 'transactionModal') {
      this.populateAccountSelect('trxAccount');
      this.populateContactSelect('trxContact', true);
      const dateInput = document.getElementById('trxDate');
      if (dateInput && !dateInput.value) dateInput.value = this.getTodayPersian();
    }

    modal.classList.add('open');
    document.body.classList.add('modal-open');
    this.syncAllCustomSelects();
  },

  closeModal(id) {
    this.closeCustomSelect();
    if (id === 'scannerModal' && (this._scannerStream || this._scannerRaf)) {
      if (this._scannerRaf) { cancelAnimationFrame(this._scannerRaf); this._scannerRaf = null; }
      if (this._scannerStream) { this._scannerStream.getTracks().forEach((t) => t.stop()); this._scannerStream = null; }
    }
    if (id === 'confirmModal' && this._confirmResolver) {
      const resolve = this._confirmResolver;
      this._confirmResolver = null;
      resolve(false);
    }
    const modal = document.getElementById(id);
    if (!modal) return;
    modal.classList.remove('open');
    if (!document.querySelector('.modal-backdrop.open')) {
      document.body.classList.remove('modal-open');
    }
  },

  /* Custom In-App Confirm Dialog */
  _confirmResolver: null,

  confirmAction({ title = 'تایید عملیات', message = 'آیا مطمئن هستید؟', confirmText = 'بله، حذف شود', type = 'danger' }) {
    return new Promise((resolve) => {
      const modal = document.getElementById('confirmModal');
      const titleEl = document.getElementById('confirmModalTitle');
      const msgEl = document.getElementById('confirmModalMessage');
      const iconEl = document.getElementById('confirmModalIcon');
      const okBtn = document.getElementById('confirmOkBtn');
      const cancelBtn = document.getElementById('confirmCancelBtn');

      if (!modal || !okBtn || !cancelBtn) {
        resolve(false);
        return;
      }

      if (titleEl) titleEl.textContent = title;
      if (msgEl) msgEl.textContent = message;
      if (iconEl) {
        iconEl.className = `confirm-icon is-${type}`;
        iconEl.innerHTML = type === 'danger' ? ICONS.trash : ICONS.alert;
      }
      okBtn.textContent = confirmText;
      okBtn.className = type === 'danger' ? 'btn btn-danger' : 'btn btn-primary';

      this._confirmResolver = resolve;

      const finish = (result) => {
        if (!this._confirmResolver) return;
        const r = this._confirmResolver;
        this._confirmResolver = null;
        this.closeModal('confirmModal');
        r(result);
      };

      okBtn.onclick = () => finish(true);
      cancelBtn.onclick = () => finish(false);

      modal.classList.add('open');
      document.body.classList.add('modal-open');
      cancelBtn.focus();
    });
  },

  /* 1-Click Settle Contact Balance */
  openSettleModal(contactId) {
    const contact = this.data.contacts.find((c) => c.id === contactId);
    if (!contact) return;

    document.getElementById('transactionForm')?.reset();
    this.openModal('transactionModal');

    const isReceivable = contact.balance > 0;
    document.getElementById('trxType').value = isReceivable ? 'income' : 'expense';
    document.getElementById('trxCategory').value = isReceivable ? 'تسویه حساب مشتری' : 'خرید کالا و مواد';
    document.getElementById('trxAmount').value = Math.abs(contact.balance);
    document.getElementById('trxContact').value = String(contact.id);
    document.getElementById('trxDate').value = this.getTodayPersian();
    document.getElementById('trxDesc').value = `${isReceivable ? 'دریافت تسویه از' : 'پرداخت تسویه به'} ${contact.name}`;
    this.syncAllCustomSelects();
  },

  showToast(message, type = 'primary') {
    const container = document.getElementById('toastContainer');
    if (!container) return;
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(8px)';
      toast.style.transition = 'opacity 0.25s, transform 0.25s';
      setTimeout(() => toast.remove(), 260);
    }, 3200);
  },

  /* Render Everything */
  renderAll() {
    this.applyBrandSettings();
    this.renderDashboard();
    this.renderInventory();
    this.renderInvoices();
    this.renderAccounting();
    this.renderContacts();
    this.renderReports();
    this.renderSettings();
    this.updateLowStockBadge();
  },

  applyBrandSettings() {
    const s = this.data.settings || getDefaultData().settings;
    const storeNameEl = document.getElementById('sidebarStoreName');
    const fiscalEl = document.getElementById('sidebarFiscalYear');
    if (storeNameEl) storeNameEl.textContent = s.companyName || 'فروشگاه شما';
    if (fiscalEl && s.fiscalYear) fiscalEl.textContent = `سال مالی ${s.fiscalYear}`;
  },

  renderSettings() {
    const s = this.data.settings || getDefaultData().settings;
    const nameEl = document.getElementById('setCompanyName');
    const typeEl = document.getElementById('setBusinessType');
    const fiscalEl = document.getElementById('setFiscalYear');
    const phoneEl = document.getElementById('setCompanyPhone');
    const econEl = document.getElementById('setEconomicCode');
    const taxEl = document.getElementById('setDefaultTax');
    const addrEl = document.getElementById('setCompanyAddress');

    if (nameEl) nameEl.value = s.companyName || '';
    if (typeEl) typeEl.value = s.businessType || 'فروشگاهی / بازرگانی';
    if (fiscalEl) fiscalEl.value = s.fiscalYear || '';
    if (phoneEl) phoneEl.value = s.companyPhone || '';
    if (econEl) econEl.value = s.economicCode || '';
    if (taxEl) taxEl.value = s.defaultTax ?? 10;
    if (addrEl) addrEl.value = s.companyAddress || '';

    this.renderWarehousesManager();
    this.renderAccountsManager();
    this.syncSettingsControls();
    this.syncAllCustomSelects();
  },

  syncSettingsControls() {
    const s = this.data.settings || getDefaultData().settings;
    const isDark = document.body.classList.contains('dark-mode');

    document.querySelectorAll('[data-set-unit]').forEach((b) => {
      b.classList.toggle('active', b.dataset.setUnit === this.currencyUnit);
    });
    document.querySelectorAll('[data-set-theme]').forEach((b) => {
      b.classList.toggle('active', b.dataset.setTheme === (isDark ? 'dark' : 'light'));
    });
    document.querySelectorAll('[data-set-costing]').forEach((b) => {
      b.classList.toggle('active', b.dataset.setCosting === (s.costingMethod || 'moving_avg'));
    });
    const negCheck = document.getElementById('setPreventNegative');
    if (negCheck) negCheck.checked = s.preventNegativeStock !== false;
  },

  renderWarehousesManager() {
    const el = document.getElementById('warehousesManageList');
    if (!el) return;
    el.innerHTML = this.data.warehouses.map((wh) => {
      const count = this.data.products.filter((p) => p.warehouse === wh).length;
      return `
        <div class="manage-item">
          <div class="manage-item-info">
            <strong>${wh}</strong>
            <span>${this.formatNumber(count)} قلم کالا در این انبار</span>
          </div>
          <button type="button" class="btn btn-sm btn-danger-outline" onclick="app.deleteWarehouse('${wh.replace(/'/g, "\\'")}')">حذف</button>
        </div>
      `;
    }).join('');
  },

  handleAddWarehouse(e) {
    e.preventDefault();
    const input = document.getElementById('newWarehouseName');
    const name = input?.value.trim();
    if (!name) return;
    if (this.data.warehouses.includes(name)) {
      this.showToast('انباری با این نام قبلاً ثبت شده است.', 'warning');
      return;
    }
    this.data.warehouses.push(name);
    this.saveData();
    this.renderAll();
    if (input) input.value = '';
    this.showToast(`انبار «${name}» اضافه شد.`, 'success');
  },

  async deleteWarehouse(whName) {
    if (this.data.warehouses.length <= 1) {
      this.showToast('حداقل یک انبار فعال باید در سیستم وجود داشته باشد.', 'warning');
      return;
    }
    const ok = await this.confirmAction({
      title: 'حذف انبار',
      message: `آیا از حذف «${whName}» اطمینان دارید؟ کالاهای این انبار به اولین انبار فعال منتقل می‌شوند.`,
      confirmText: 'بله، حذف انبار',
      type: 'danger'
    });
    if (!ok) return;
    this.data.warehouses = this.data.warehouses.filter((w) => w !== whName);
    const fallback = this.data.warehouses[0];
    this.data.products.forEach((p) => {
      if (p.warehouse === whName) p.warehouse = fallback;
    });
    this.saveData();
    this.renderAll();
    this.showToast(`انبار «${whName}» حذف شد.`, 'warning');
  },

  renderAccountsManager() {
    const el = document.getElementById('accountsManageList');
    if (!el) return;
    el.innerHTML = this.data.accounts.map((acc) => `
      <div class="manage-item">
        <div class="manage-item-info">
          <strong>${acc.name}</strong>
          <span>مانده: ${this.formatCurrency(acc.balance)}</span>
        </div>
        <button type="button" class="btn btn-sm btn-danger-outline" onclick="app.deleteAccount('${acc.id}')">حذف</button>
      </div>
    `).join('');
  },

  handleAccountSubmit(e) {
    e.preventDefault();
    const name = document.getElementById('accName')?.value.trim();
    const balance = Number(document.getElementById('accBalance')?.value || 0);
    if (!name) return;
    this.data.accounts.push({
      id: `acc_${Date.now()}`,
      name,
      balance
    });
    this.saveData();
    this.renderAll();
    e.target.reset();
    this.closeModal('accountModal');
    this.showToast(`حساب «${name}» با موفقیت تعریف شد.`, 'success');
  },

  async deleteAccount(accId) {
    if (this.data.accounts.length <= 1) {
      this.showToast('حداقل یک حساب یا صندوق باید فعال باشد.', 'warning');
      return;
    }
    const acc = this.data.accounts.find((a) => a.id === accId);
    const ok = await this.confirmAction({
      title: 'حذف حساب بانکی / صندوق',
      message: `آیا از حذف «${acc ? acc.name : 'این حساب'}» اطمینان دارید؟`,
      confirmText: 'بله، حذف حساب',
      type: 'danger'
    });
    if (!ok) return;
    this.data.accounts = this.data.accounts.filter((a) => a.id !== accId);
    this.saveData();
    this.renderAll();
    this.showToast('حساب حذف شد.', 'warning');
  },

  handleSettingsBusinessSubmit(e) {
    e.preventDefault();
    const s = this.data.settings || getDefaultData().settings;
    s.companyName = document.getElementById('setCompanyName')?.value.trim() || 'فروشگاه شما';
    s.businessType = document.getElementById('setBusinessType')?.value || 'فروشگاهی / بازرگانی';
    s.fiscalYear = document.getElementById('setFiscalYear')?.value.trim() || '۱۴۰۵';
    s.companyPhone = document.getElementById('setCompanyPhone')?.value.trim() || '';
    s.economicCode = document.getElementById('setEconomicCode')?.value.trim() || '';
    s.defaultTax = Number(document.getElementById('setDefaultTax')?.value ?? 10);
    s.companyAddress = document.getElementById('setCompanyAddress')?.value.trim() || '';
    this.data.settings = s;
    this.saveData();
    this.applyBrandSettings();
    this.showToast('مشخصات فروشگاه شما با موفقیت ذخیره شد.', 'success');
  },

  setCostingMethod(method) {
    this.data.settings.costingMethod = method;
    this.saveData();
    this.syncSettingsControls();
    this.showToast(`روش ارزیابی موجودی به «${method === 'fifo' ? 'FIFO' : 'میانگین موزون'}» تغییر یافت.`, 'success');
  },

  setPreventNegative(enabled) {
    this.data.settings.preventNegativeStock = Boolean(enabled);
    this.saveData();
    this.showToast(enabled ? 'جلوگیری از موجودی منفی فعال شد.' : 'محدودیت موجودی منفی غیرفعال شد.', 'warning');
  },

  updateLowStockBadge() {
    const count = this.data.products.filter((p) => p.stock <= p.minStock).length;
    const badge = document.getElementById('navLowStockBadge');
    if (!badge) return;
    if (count > 0) {
      badge.textContent = this.formatNumber(count);
      badge.style.display = 'inline-flex';
    } else {
      badge.style.display = 'none';
    }
  },

  /* 1. Dashboard */
  renderDashboard() {
    const totalIncome = this.data.transactions.filter((t) => t.type === 'income').reduce((s, t) => s + t.amount, 0);
    const totalExpense = this.data.transactions.filter((t) => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
    const inventoryValue = this.data.products.reduce((s, p) => s + p.stock * p.buyPrice, 0);
    const totalCash = this.data.accounts.reduce((s, a) => s + a.balance, 0);
    const lowStockProducts = this.data.products.filter((p) => p.stock <= p.minStock);

    const statsEl = document.getElementById('dashboardStats');
    if (statsEl) {
      const netBalance = totalIncome - totalExpense;
      statsEl.innerHTML = `
        <div class="stat-card">
          <div class="stat-card-top">
            <span class="stat-label">نقد و بانک</span>
            <div class="stat-icon icon-blue">${ICONS.wallet}</div>
          </div>
          <div class="stat-value">${this.formatCurrencyHTML(totalCash)}</div>
          <div class="stat-sub text-success">${this.formatNumber(this.data.accounts.length)} حساب فعال</div>
        </div>
        <div class="stat-card">
          <div class="stat-card-top">
            <span class="stat-label">فروش و درآمد</span>
            <div class="stat-icon icon-green">${ICONS.trendUp}</div>
          </div>
          <div class="stat-value">${this.formatCurrencyHTML(totalIncome)}</div>
          <div class="stat-sub ${netBalance >= 0 ? 'text-success' : 'text-danger'}">تراز: ${netBalance >= 0 ? '+' : ''}${this.formatCompactMoney(netBalance)}</div>
        </div>
        <div class="stat-card">
          <div class="stat-card-top">
            <span class="stat-label">ارزش انبار</span>
            <div class="stat-icon icon-amber">${ICONS.package}</div>
          </div>
          <div class="stat-value">${this.formatCurrencyHTML(inventoryValue)}</div>
          <div class="stat-sub">${this.formatNumber(this.data.products.length)} قلم کالا</div>
        </div>
        <div class="stat-card">
          <div class="stat-card-top">
            <span class="stat-label">کسری موجودی</span>
            <div class="stat-icon icon-red">${ICONS.alert}</div>
          </div>
          <div class="stat-value">${this.formatNumber(lowStockProducts.length)} <span class="money-unit">کالا</span></div>
          <div class="stat-sub ${lowStockProducts.length ? 'text-danger' : 'text-success'}">${lowStockProducts.length ? 'نیازمند شارژ' : 'موجودی کامل'}</div>
        </div>
      `;
    }

    const chartEl = document.getElementById('revenueChart');
    if (chartEl) {
      const chartCard = chartEl.closest('.chart-card');
      const sumIncome6 = this.data.monthlyChart.reduce((s, m) => s + m.income, 0);
      const sumExpense6 = this.data.monthlyChart.reduce((s, m) => s + m.expense, 0);
      const sumProfit6 = sumIncome6 - sumExpense6;

      let summaryStrip = chartCard?.querySelector('.chart-summary-strip');
      if (chartCard && !summaryStrip) {
        summaryStrip = document.createElement('div');
        summaryStrip.className = 'chart-summary-strip';
        chartCard.insertBefore(summaryStrip, chartEl);
      }
      if (summaryStrip) {
        summaryStrip.innerHTML = `
          <div class="chart-kpi">
            <span>فروش ۶ ماهه</span>
            <strong class="text-success">${this.formatCurrencyHTML(sumIncome6)}</strong>
          </div>
          <div class="chart-kpi">
            <span>هزینه ۶ ماهه</span>
            <strong class="text-danger">${this.formatCurrencyHTML(sumExpense6)}</strong>
          </div>
          <div class="chart-kpi">
            <span>سود خالص ۶ ماهه</span>
            <strong class="${sumProfit6 >= 0 ? 'text-success' : 'text-danger'}">${this.formatCurrencyHTML(sumProfit6)}</strong>
          </div>
        `;
      }

      const rawMax = Math.max(...this.data.monthlyChart.flatMap((m) => [m.income, m.expense]), 1);
      const { niceMax, ticks } = this.getNiceChartScale(rawMax, 4);

      // Determine unified scale divisor for clean non-overlapping bar labels
      const maxDisplay = this.toDisplayAmount(niceMax);
      const unitWord = this.currencyUnit === 'rial' ? 'ریال' : 'تومان';
      let scaleDivisor = 1;
      let scaleUnitText = unitWord;
      if (maxDisplay >= 1e9) {
        scaleDivisor = 1e9;
        scaleUnitText = `میلیارد ${unitWord}`;
      } else if (maxDisplay >= 1e6) {
        scaleDivisor = 1e6;
        scaleUnitText = `میلیون ${unitWord}`;
      } else if (maxDisplay >= 1e3) {
        scaleDivisor = 1e3;
        scaleUnitText = `هزار ${unitWord}`;
      }

      const formatBarNum = (tomanVal) => {
        const scaled = this.toDisplayAmount(tomanVal) / scaleDivisor;
        const decimals = scaled < 10 ? 1 : 0;
        const str = scaled.toFixed(decimals).replace(/\.0$/, '');
        return Number(str).toLocaleString('fa-IR');
      };

      // Update or add unified unit pill in chart legend
      const legendEl = chartCard?.querySelector('.chart-legend');
      if (legendEl) {
        let unitPill = legendEl.querySelector('.chart-unit-pill');
        if (!unitPill) {
          unitPill = document.createElement('span');
          unitPill.className = 'chart-unit-pill';
          legendEl.appendChild(unitPill);
        }
        unitPill.textContent = `واحد: ${scaleUnitText}`;
      }

      chartEl.innerHTML = `
        <div class="chart-yaxis" aria-hidden="true">
          ${ticks.map((t) => `<span>${t === 0 ? '۰' : formatBarNum(t)}</span>`).join('')}
        </div>
        <div class="chart-scroll">
          <div class="bar-chart">
            ${this.data.monthlyChart.map((m) => {
              const incH = Math.max(8, Math.round((m.income / niceMax) * 86));
              const expH = Math.max(8, Math.round((m.expense / niceMax) * 86));
              const netMonth = m.income - m.expense;
              return `
                <div class="bar-group">
                  <div class="bar-stage">
                    <div class="bars-wrap">
                      <div class="bar-col">
                        <span class="bar-val bar-val-income">${formatBarNum(m.income)}</span>
                        <div class="bar bar-income" tabindex="0" style="height:${incH}%" data-tooltip="درآمد ${m.month}: ${this.formatCurrency(m.income)} | سود: ${this.formatCurrency(netMonth)}"></div>
                      </div>
                      <div class="bar-col">
                        <span class="bar-val bar-val-expense">${formatBarNum(m.expense)}</span>
                        <div class="bar bar-expense" tabindex="0" style="height:${expH}%" data-tooltip="هزینه ${m.month}: ${this.formatCurrency(m.expense)}"></div>
                      </div>
                    </div>
                  </div>
                  <span class="bar-label">${m.month}</span>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      `;
    }

    const lowStockEl = document.getElementById('lowStockList');
    if (lowStockEl) {
      if (!lowStockProducts.length) {
        lowStockEl.innerHTML = '<div class="empty-state">همه کالاها موجودی کافی دارند.</div>';
      } else {
        lowStockEl.innerHTML = lowStockProducts.map((p) => {
          const pct = p.minStock > 0 ? Math.min(100, Math.round((p.stock / p.minStock) * 100)) : 0;
          const isOut = p.stock === 0;
          return `
            <div class="stock-alert-item">
              <div class="stock-alert-info">
                <div class="stock-alert-title">${p.name}</div>
                <div class="stock-alert-meta">${p.warehouse} • حداقل مجاز: ${this.formatNumber(p.minStock)} ${p.unit}</div>
                <div class="stock-mini-bar">
                  <div class="stock-mini-fill ${isOut ? 'is-out' : 'is-low'}" style="width:${isOut ? 8 : Math.max(14, pct)}%"></div>
                </div>
              </div>
              <span class="badge stock-badge ${isOut ? 'badge-danger' : 'badge-warning'}">
                ${isOut ? 'ناموجود' : `${this.formatNumber(p.stock)} ${p.unit}`}
              </span>
            </div>
          `;
        }).join('');
      }
    }

    const recentEl = document.getElementById('recentTransactionsTable');
    if (recentEl) {
      const recent = [...this.data.transactions].slice(-5).reverse();
      recentEl.innerHTML = recent.length
        ? recent.map((t) => `
            <tr>
              <td><span class="doc-code">${t.docNo}</span></td>
              <td>${t.date}</td>
              <td class="wrap-cell">${t.desc}</td>
              <td><span class="badge ${t.type === 'income' ? 'badge-success' : 'badge-danger'}">${t.type === 'income' ? 'دریافت' : 'پرداخت'}</span></td>
              <td class="num-col ${t.type === 'income' ? 'text-success' : 'text-danger'}">${this.formatCurrencyHTML(t.amount)}</td>
            </tr>
          `).join('')
        : '<tr><td colspan="5" class="empty-state">تراکنشی ثبت نشده است.</td></tr>';
    }

    const banksEl = document.getElementById('bankAccountsSummary');
    if (banksEl) {
      banksEl.innerHTML = this.data.accounts.map((a) => `
        <div class="list-item">
          <div class="list-item-main">
            <div class="list-item-title">${a.name}</div>
            <div class="list-item-sub">حساب فعال خزانه</div>
          </div>
          <div class="list-amount text-success">${this.formatCurrencyHTML(a.balance)}</div>
        </div>
      `).join('');
    }
  },

  /* 2. Inventory */
  renderInventory() {
    const search = (document.getElementById('inventorySearch')?.value || '').trim().toLowerCase();
    const whFilter = document.getElementById('inventoryWarehouseFilter')?.value || 'all';
    const catFilter = document.getElementById('inventoryCategoryFilter')?.value || 'all';
    const stockFilter = document.getElementById('inventoryStockFilter')?.value || 'all';

    // Populate warehouse filter dynamically from store warehouses
    const whSelect = document.getElementById('inventoryWarehouseFilter');
    if (whSelect) {
      const curWh = whSelect.value;
      const whs = this.data.warehouses || ['انبار مرکزی'];
      whSelect.innerHTML = '<option value="all">همه انبارها</option>' +
        whs.map((w) => `<option value="${w}">${w}</option>`).join('');
      if (whs.includes(curWh)) whSelect.value = curWh;
    }

    // Populate category filter dynamically
    const catSelect = document.getElementById('inventoryCategoryFilter');
    if (catSelect) {
      const currentVal = catSelect.value;
      const cats = [...new Set(this.data.products.map((p) => p.category))];
      catSelect.innerHTML = '<option value="all">همه دسته‌بندی‌ها</option>' +
        cats.map((c) => `<option value="${c}">${c}</option>`).join('');
      if (cats.includes(currentVal)) catSelect.value = currentVal;
    }

    const filtered = this.data.products.filter((p) => {
      const matchesSearch = !search ||
        p.name.toLowerCase().includes(search) ||
        p.sku.toLowerCase().includes(search) ||
        (p.barcode || '').toLowerCase().includes(search) ||
        p.category.toLowerCase().includes(search);
      const matchesWh = whFilter === 'all' || (p.warehouse || 'انبار مرکزی') === whFilter;
      const matchesCat = catFilter === 'all' || p.category === catFilter;
      let matchesStock = true;
      if (stockFilter === 'in_stock') matchesStock = p.stock > p.minStock;
      else if (stockFilter === 'low_stock') matchesStock = p.stock > 0 && p.stock <= p.minStock;
      else if (stockFilter === 'out_of_stock') matchesStock = p.stock === 0;
      return matchesSearch && matchesWh && matchesCat && matchesStock;
    });

    const totalCountEl = document.getElementById('inventoryTotalCount');
    if (totalCountEl) totalCountEl.textContent = `${this.formatNumber(filtered.length)} کالا`;

    const tbody = document.getElementById('inventoryTableBody');
    if (tbody) {
      tbody.innerHTML = filtered.length
        ? filtered.map((p) => {
            const status = p.stock === 0
              ? '<span class="badge badge-danger">ناموجود</span>'
              : p.stock <= p.minStock
                ? '<span class="badge badge-warning">کمبود موجودی</span>'
                : '<span class="badge badge-success">موجود</span>';
            return `
              <tr>
                <td><span class="doc-code">${p.sku}</span></td>
                <td class="wrap-cell">${p.name}<br><small class="text-muted">${p.category}</small></td>
                <td><span class="badge badge-primary">${p.warehouse || 'انبار مرکزی'}</span></td>
                <td class="num-col"><strong>${this.formatNumber(p.stock)}</strong> <span class="money-unit">${p.unit}</span></td>
                <td class="num-col">${this.formatCurrencyHTML(p.buyPrice)}</td>
                <td class="num-col">${this.formatCurrencyHTML(p.sellPrice)}</td>
                <td class="num-col"><strong>${this.formatCurrencyHTML(p.stock * p.buyPrice)}</strong></td>
                <td>${status}</td>
                <td>
                  <div class="action-btns">
                    <button class="btn btn-sm btn-outline" title="برچسب بارکد و QR" aria-label="بارکد و QR" onclick="app.openBarcodePreview(${p.id})">${ICONS.qr}</button>
                    <button class="btn btn-sm btn-outline" onclick="app.openProductModal(${p.id})">ویرایش</button>
                    <button class="btn btn-sm btn-danger-outline" onclick="app.deleteProduct(${p.id})">حذف</button>
                  </div>
                </td>
              </tr>
            `;
          }).join('')
        : '<tr><td colspan="9" class="empty-state">کالایی با این فیلتر یافت نشد.</td></tr>';
    }

    const moveBody = document.getElementById('stockMovementsTableBody');
    if (moveBody) {
      const moves = [...this.data.stockMovements].reverse();
      moveBody.innerHTML = moves.length
        ? moves.map((m) => `
            <tr>
              <td>${m.date}</td>
              <td class="wrap-cell">${m.productName}</td>
              <td>${m.warehouse || 'انبار مرکزی'}</td>
              <td><span class="badge ${m.type === 'in' ? 'badge-success' : 'badge-danger'}">${m.type === 'in' ? 'ورود' : 'خروج'}</span></td>
              <td>${this.formatNumber(m.qty)}</td>
              <td>${this.formatNumber(m.stockAfter)}</td>
              <td class="wrap-cell">${m.note}</td>
            </tr>
          `).join('')
        : '<tr><td colspan="7" class="empty-state">گردشی ثبت نشده است.</td></tr>';
    }
  },

  openProductModal(productId = null, prefillBarcode = '') {
    const form = document.getElementById('productForm');
    form?.reset();
    document.getElementById('prodId').value = '';

    // Populate store warehouses dynamically
    const whEl = document.getElementById('prodWarehouse');
    if (whEl) {
      whEl.innerHTML = (this.data.warehouses || ['انبار مرکزی'])
        .map((w) => `<option value="${w}">${w}</option>`)
        .join('');
    }

    if (productId) {
      const prod = this.data.products.find((p) => p.id === productId);
      if (prod) {
        document.getElementById('productModalTitle').textContent = 'ویرایش مشخصات کالا';
        document.getElementById('prodId').value = prod.id;
        document.getElementById('prodBarcode').value = prod.barcode || '';
        document.getElementById('prodSku').value = prod.sku;
        document.getElementById('prodName').value = prod.name;
        document.getElementById('prodCategory').value = prod.category;
        document.getElementById('prodWarehouse').value = prod.warehouse || this.data.warehouses[0];
        document.getElementById('prodUnit').value = prod.unit;
        document.getElementById('prodBuyPrice').value = prod.buyPrice;
        document.getElementById('prodSellPrice').value = prod.sellPrice;
        document.getElementById('prodStock').value = prod.stock;
        document.getElementById('prodMinStock').value = prod.minStock;
      }
    } else {
      document.getElementById('productModalTitle').textContent = 'تعریف کالای جدید';
      document.getElementById('prodSku').value = `PRD-${101 + this.data.products.length}`;
      document.getElementById('prodBarcode').value = prefillBarcode || '';
      document.getElementById('prodMinStock').value = 5;
    }

    this.openModal('productModal');
    this.syncAllCustomSelects();
  },

  handleProductSubmit(e) {
    e.preventDefault();
    const id = Number(document.getElementById('prodId').value);
    const barcodeVal = document.getElementById('prodBarcode')?.value.trim() || this.createRandomBarcode();
    const payload = {
      sku: document.getElementById('prodSku').value.trim(),
      barcode: barcodeVal,
      name: document.getElementById('prodName').value.trim(),
      category: document.getElementById('prodCategory').value.trim(),
      warehouse: document.getElementById('prodWarehouse').value,
      unit: document.getElementById('prodUnit').value,
      buyPrice: Number(document.getElementById('prodBuyPrice').value),
      sellPrice: Number(document.getElementById('prodSellPrice').value),
      stock: Number(document.getElementById('prodStock').value),
      minStock: Number(document.getElementById('prodMinStock').value)
    };

    if (id) {
      const idx = this.data.products.findIndex((p) => p.id === id);
      if (idx !== -1) this.data.products[idx] = { ...this.data.products[idx], ...payload };
      this.showToast('اطلاعات کالا به‌روزرسانی شد.', 'success');
    } else {
      this.data.products.push({ id: Date.now(), ...payload });
      this.showToast('کالای جدید به انبار اضافه شد.', 'success');
    }

    this.saveData();
    this.renderAll();
    this.closeModal('productModal');
  },

  async deleteProduct(id) {
    const prod = this.data.products.find((p) => p.id === id);
    const ok = await this.confirmAction({
      title: 'حذف کالا از انبار',
      message: `آیا از حذف «${prod ? prod.name : 'این کالا'}» اطمینان دارید؟ این عملیات قابل بازگشت نیست.`,
      confirmText: 'بله، حذف شود',
      type: 'danger'
    });
    if (!ok) return;
    this.data.products = this.data.products.filter((p) => p.id !== id);
    this.saveData();
    this.renderAll();
    this.showToast('کالا حذف شد.', 'warning');
  },

  handleStockMovementSubmit(e) {
    e.preventDefault();
    const productId = Number(document.getElementById('moveProductId').value);
    const type = document.getElementById('moveType').value;
    const qty = Number(document.getElementById('moveQty').value);
    const note = document.getElementById('moveNote').value.trim();

    const prod = this.data.products.find((p) => p.id === productId);
    if (!prod) return;

    if (type === 'out' && this.data.settings?.preventNegativeStock !== false && prod.stock < qty) {
      this.showToast('موجودی انبار برای این خروج کافی نیست.', 'danger');
      return;
    }

    prod.stock += type === 'in' ? qty : -qty;
    this.data.stockMovements.push({
      id: Date.now(),
      date: this.getTodayPersian(),
      productName: prod.name,
      warehouse: prod.warehouse || 'انبار مرکزی',
      type,
      qty,
      stockAfter: prod.stock,
      note
    });

    this.saveData();
    this.renderAll();
    e.target.reset();
    this.closeModal('stockMovementModal');
    this.showToast('حواله انبار با موفقیت ثبت شد.', 'success');
  },

  /* Barcode & QR Code Engine (Hardware Scanner + Camera + Label Generator) */
  _scannerMode: 'search',
  _scannerStream: null,
  _scannerRaf: null,

  createRandomBarcode() {
    const rand = String(Math.floor(1000000000 + Math.random() * 9000000000)).slice(0, 10);
    return `626${rand}`;
  },

  generateProductBarcode() {
    const input = document.getElementById('prodBarcode');
    if (input) {
      input.value = this.createRandomBarcode();
      this.showToast('بارکد اختصاصی برای کالا تولید شد.', 'success');
    }
  },

  async openScanner(mode = 'search') {
    this._scannerMode = mode;
    const modal = document.getElementById('scannerModal');
    const statusEl = document.getElementById('scannerStatus');
    const manualInput = document.getElementById('manualBarcodeInput');
    if (!modal) return;

    if (manualInput) manualInput.value = '';
    modal.classList.add('open');
    document.body.classList.add('modal-open');
    setTimeout(() => manualInput?.focus(), 100);

    // Start rear camera if available
    if (navigator.mediaDevices?.getUserMedia) {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: 'environment' }
        });
        this._scannerStream = stream;
        const video = document.getElementById('scannerVideo');
        if (video) {
          video.srcObject = stream;
          await video.play();
        }
        if ('BarcodeDetector' in window) {
          if (statusEl) statusEl.textContent = 'دوربین فعال است؛ بارکد یا QR Code را داخل کادر قرار دهید';
          const detector = new window.BarcodeDetector({
            formats: ['qr_code', 'ean_13', 'ean_8', 'code_128', 'code_39', 'upc_a']
          });
          const scanFrame = async () => {
            if (!this._scannerStream) return;
            try {
              const videoEl = document.getElementById('scannerVideo');
              if (videoEl && videoEl.readyState === 4) {
                const codes = await detector.detect(videoEl);
                if (codes.length && codes[0].rawValue) {
                  this.handleScannedCode(codes[0].rawValue);
                  return;
                }
              }
            } catch { /* ignore frame error */ }
            this._scannerRaf = requestAnimationFrame(scanFrame);
          };
          this._scannerRaf = requestAnimationFrame(scanFrame);
        } else if (statusEl) {
          statusEl.textContent = 'دوربین روشن است؛ برای اسکن فوری از دستگاه بارکدخوان یا کادر پایین استفاده کنید';
        }
      } catch {
        if (statusEl) statusEl.textContent = 'دسترسی به دوربین فعال نیست؛ با دستگاه بارکدخوان یا کادر پایین کد را وارد کنید';
      }
    } else if (statusEl) {
      statusEl.textContent = 'از دستگاه بارکدخوان (USB/Bluetooth) یا کادر پایین استفاده کنید';
    }
  },

  closeScanner() {
    if (this._scannerRaf) {
      cancelAnimationFrame(this._scannerRaf);
      this._scannerRaf = null;
    }
    if (this._scannerStream) {
      this._scannerStream.getTracks().forEach((t) => t.stop());
      this._scannerStream = null;
    }
    const video = document.getElementById('scannerVideo');
    if (video) video.srcObject = null;
    this.closeModal('scannerModal');
  },

  async handleScannedCode(rawCode) {
    const code = String(rawCode || '').trim();
    if (!code) return;
    this.closeScanner();

    if (this._scannerMode === 'product') {
      const input = document.getElementById('prodBarcode');
      if (input) input.value = code;
      this.showToast(`کد «${code}» در فرم کالا ثبت شد.`, 'success');
      return;
    }

    const found = this.data.products.find(
      (p) => (p.barcode || '').toLowerCase() === code.toLowerCase() || p.sku.toLowerCase() === code.toLowerCase()
    );

    if (this._scannerMode === 'invoice') {
      if (!found) {
        this.showToast(`کالایی با بارکد «${code}» در انبار یافت نشد.`, 'warning');
        return;
      }
      // Increment existing row if already in invoice, else add new row
      const existingRow = Array.from(document.querySelectorAll('#invoiceItemsBody tr')).find(
        (tr) => Number(tr.querySelector('.inv-prod-select')?.value) === found.id
      );
      if (existingRow) {
        const qtyInput = existingRow.querySelector('.inv-qty');
        if (qtyInput) qtyInput.value = Number(qtyInput.value || 0) + 1;
        this.recalcInvoiceTotals();
      } else {
        this.addInvoiceRow();
        const rows = document.querySelectorAll('#invoiceItemsBody tr');
        const lastRow = rows[rows.length - 1];
        const sel = lastRow?.querySelector('.inv-prod-select');
        if (sel) {
          sel.value = String(found.id);
          this.onInvoiceProductChange(sel);
          this.syncAllCustomSelects();
        }
      }
      this.showToast(`«${found.name}» به فاکتور اضافه شد.`, 'success');
      return;
    }

    // Default: Inventory Search mode
    if (found) {
      this.switchTab('inventory');
      this.switchInventoryView('products');
      const searchEl = document.getElementById('inventorySearch');
      if (searchEl) {
        searchEl.value = found.barcode || found.sku;
        this.renderInventory();
      }
      this.showToast(`کالای «${found.name}» یافت شد.`, 'success');
    } else {
      const createNew = await this.confirmAction({
        title: 'کالا با این بارکد ثبت نشده است',
        message: `کد «${code}» در انبار پیدا نشد. آیا می‌خواهید کالای جدیدی با این بارکد تعریف کنید؟`,
        confirmText: 'بله، تعریف کالای جدید',
        type: 'warning'
      });
      if (createNew) {
        this.openProductModal(null, code);
      }
    }
  },

  buildBarcodeSVG(code) {
    const str = String(code || '6260000000000');
    let bars = '';
    let x = 6;
    for (let i = 0; i < str.length; i++) {
      const c = str.charCodeAt(i);
      for (let b = 0; b < 4; b++) {
        const w = ((c >> b) & 1) ? 3 : 1.5;
        if (b % 2 === 0) {
          bars += `<rect x="${x}" y="0" width="${w}" height="46" fill="#111827"/>`;
        }
        x += w + 1.5;
      }
    }
    return `<svg viewBox="0 0 ${Math.ceil(x + 6)} 46" width="160" height="46" xmlns="http://www.w3.org/2000/svg">${bars}</svg>`;
  },

  buildQrSVG(code) {
    const str = String(code || '6260000000000');
    const size = 15;
    let hash = 2166136261;
    for (let i = 0; i < str.length; i++) {
      hash ^= str.charCodeAt(i);
      hash = Math.imul(hash, 16777619);
    }
    let cells = '';
    const isFinder = (r, c) =>
      (r < 5 && c < 5) || (r < 5 && c >= size - 5) || (r >= size - 5 && c < 5);

    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        let on = false;
        if (isFinder(r, c)) {
          const lr = r < 5 ? r : r - (size - 5);
          const lc = c < 5 ? c : c - (size - 5);
          on = lr === 0 || lr === 4 || lc === 0 || lc === 4 || (lr === 2 && lc === 2);
        } else {
          const bit = Math.abs(Math.imul(hash ^ (r * 31 + c * 17), 2654435761)) & 1;
          on = bit === 1;
        }
        if (on) {
          cells += `<rect x="${c * 5 + 4}" y="${r * 5 + 4}" width="4.6" height="4.6" rx="0.8" fill="#111827"/>`;
        }
      }
    }
    const dim = size * 5 + 8;
    return `<svg viewBox="0 0 ${dim} ${dim}" width="78" height="78" xmlns="http://www.w3.org/2000/svg"><rect width="${dim}" height="${dim}" fill="#fff"/>${cells}</svg>`;
  },

  openBarcodePreview(productId) {
    const prod = this.data.products.find((p) => p.id === productId);
    if (!prod) return;
    const code = prod.barcode || prod.sku;
    const storeName = this.data.settings?.companyName || 'فروشگاه شما';
    const container = document.getElementById('barcodePreviewContent');
    if (!container) return;

    container.innerHTML = `
      <div class="barcode-label-card">
        <div class="barcode-label-store">${storeName}</div>
        <div class="barcode-label-name">${prod.name}</div>
        <div class="barcode-label-codes">
          <div class="barcode-svg-wrap">
            ${this.buildBarcodeSVG(code)}
            <span class="barcode-code-text">${code}</span>
          </div>
          ${this.buildQrSVG(code)}
        </div>
        <div class="barcode-label-price">${this.formatCurrency(prod.sellPrice)}</div>
      </div>
    `;
    this.openModal('barcodePreviewModal');
  },

  /* 3. Invoices */
  openQuickInvoice(type = 'sale') {
    this.switchTab('invoices');
    const card = document.getElementById('invoiceFormCard');
    if (card) card.style.display = 'block';

    document.getElementById('invoiceType').value = type;
    document.getElementById('invoiceTypeSelect').value = type;
    this.handleInvoiceTypeChange(type);

    const nextNum = 1001 + this.data.invoices.length;
    document.getElementById('invoiceNumber').value = `INV-1405-${nextNum}`;
    document.getElementById('invoiceDate').value = this.getTodayPersian();
    document.getElementById('invDiscount').value = 0;
    document.getElementById('invTaxRate').value = this.data.settings?.defaultTax ?? 10;
    document.getElementById('invoiceNote').value = '';

    this.populateContactSelect('invoiceContact', false);
    this.populateAccountSelect('invoiceAccount');

    const tbody = document.getElementById('invoiceItemsBody');
    if (tbody) {
      tbody.innerHTML = '';
      this.addInvoiceRow();
    }
    this.recalcInvoiceTotals();
    this.syncAllCustomSelects();
    card?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  },

  closeInvoiceForm() {
    const card = document.getElementById('invoiceFormCard');
    if (card) card.style.display = 'none';
  },

  handleInvoiceTypeChange(type) {
    document.getElementById('invoiceType').value = type;
    const title = document.getElementById('invoiceFormTitle');
    if (title) {
      title.textContent = type === 'sale' ? 'صدور فاکتور فروش جدید' : 'صدور فاکتور خرید جدید';
    }
  },

  addInvoiceRow() {
    const tbody = document.getElementById('invoiceItemsBody');
    if (!tbody) return;
    const type = document.getElementById('invoiceType')?.value || 'sale';

    const tr = document.createElement('tr');
    const options = this.data.products.map((p) => {
      const price = type === 'sale' ? p.sellPrice : p.buyPrice;
      return `<option value="${p.id}" data-price="${price}">${p.name} (موجودی: ${this.formatNumber(p.stock)})</option>`;
    }).join('');

    const firstProd = this.data.products[0];
    const defaultPrice = firstProd ? (type === 'sale' ? firstProd.sellPrice : firstProd.buyPrice) : 0;

    tr.innerHTML = `
      <td>
        <select class="form-select inv-prod-select" style="width:100%" onchange="app.onInvoiceProductChange(this)">
          ${options}
        </select>
      </td>
      <td><input type="number" class="form-control inv-qty" value="1" min="1" oninput="app.recalcInvoiceTotals()" /></td>
      <td><input type="number" class="form-control inv-price" value="${defaultPrice}" min="0" oninput="app.recalcInvoiceTotals()" /></td>
      <td class="inv-row-total"><strong>${this.formatCurrency(defaultPrice)}</strong></td>
      <td><button type="button" class="btn btn-sm btn-danger-outline" aria-label="حذف ردیف" onclick="this.closest('tr').remove(); app.recalcInvoiceTotals();">${ICONS.trash}</button></td>
    `;
    tbody.appendChild(tr);
    this.upgradeAllSelects(tr);
    this.recalcInvoiceTotals();
  },

  onInvoiceProductChange(selectEl) {
    const selectedOpt = selectEl.options[selectEl.selectedIndex];
    const price = Number(selectedOpt?.dataset.price || 0);
    const row = selectEl.closest('tr');
    const priceInput = row?.querySelector('.inv-price');
    if (priceInput) priceInput.value = price;
    this.recalcInvoiceTotals();
  },

  recalcInvoiceTotals() {
    let subtotal = 0;
    document.querySelectorAll('#invoiceItemsBody tr').forEach((tr) => {
      const qty = Number(tr.querySelector('.inv-qty')?.value || 0);
      const price = Number(tr.querySelector('.inv-price')?.value || 0);
      const rowTotal = qty * price;
      subtotal += rowTotal;
      const totalCell = tr.querySelector('.inv-row-total');
      if (totalCell) totalCell.innerHTML = `<strong>${this.formatCurrency(rowTotal)}</strong>`;
    });

    const discount = Number(document.getElementById('invDiscount')?.value || 0);
    const taxRate = Number(document.getElementById('invTaxRate')?.value || 0);
    const taxable = Math.max(0, subtotal - discount);
    const grandTotal = Math.round(taxable + (taxable * taxRate) / 100);

    const subEl = document.getElementById('invSubtotal');
    const grandEl = document.getElementById('invGrandTotal');
    if (subEl) subEl.textContent = this.formatCurrency(subtotal);
    if (grandEl) grandEl.textContent = this.formatCurrency(grandTotal);
  },

  handleInvoiceSubmit(e) {
    e.preventDefault();
    const type = document.getElementById('invoiceType').value;
    const number = document.getElementById('invoiceNumber').value;
    const contactId = Number(document.getElementById('invoiceContact').value);
    const date = document.getElementById('invoiceDate').value.trim();
    const paymentStatus = document.getElementById('invoicePaymentStatus').value;
    const accountId = document.getElementById('invoiceAccount').value;
    const note = document.getElementById('invoiceNote').value.trim();
    const discount = Number(document.getElementById('invDiscount').value || 0);
    const taxRate = Number(document.getElementById('invTaxRate').value || 0);

    const items = [];
    document.querySelectorAll('#invoiceItemsBody tr').forEach((tr) => {
      const productId = Number(tr.querySelector('.inv-prod-select')?.value);
      const qty = Number(tr.querySelector('.inv-qty')?.value || 0);
      const price = Number(tr.querySelector('.inv-price')?.value || 0);
      const prod = this.data.products.find((p) => p.id === productId);
      if (prod && qty > 0) {
        items.push({ productId, name: prod.name, qty, price });
      }
    });

    if (!items.length) {
      this.showToast('حداقل یک قلم کالا به فاکتور اضافه کنید.', 'warning');
      return;
    }

    if (type === 'sale' && this.data.settings?.preventNegativeStock !== false) {
      for (const item of items) {
        const prod = this.data.products.find((p) => p.id === item.productId);
        if (prod && prod.stock < item.qty) {
          this.showToast(`موجودی کالای «${prod.name}» کافی نیست.`, 'danger');
          return;
        }
      }
    }

    const subtotal = items.reduce((s, it) => s + it.qty * it.price, 0);
    const taxable = Math.max(0, subtotal - discount);
    const grandTotal = Math.round(taxable + (taxable * taxRate) / 100);

    // Update stock, Moving Weighted Average cost on purchase, and Kardex
    items.forEach((item) => {
      const prod = this.data.products.find((p) => p.id === item.productId);
      if (prod) {
        if (type === 'purchase') {
          const prevVal = prod.stock * prod.buyPrice;
          const newVal = item.qty * item.price;
          const newStock = prod.stock + item.qty;
          prod.buyPrice = newStock > 0 ? Math.round((prevVal + newVal) / newStock) : item.price;
          prod.stock = newStock;
        } else {
          prod.stock -= item.qty;
        }

        this.data.stockMovements.push({
          id: Date.now() + Math.random(),
          date,
          productName: prod.name,
          warehouse: prod.warehouse || 'انبار مرکزی',
          type: type === 'purchase' ? 'in' : 'out',
          qty: item.qty,
          stockAfter: prod.stock,
          note: `${type === 'sale' ? 'فاکتور فروش' : 'فاکتور خرید'} ${number}`
        });
      }
    });

    if (paymentStatus === 'paid') {
      const acc = this.data.accounts.find((a) => a.id === accountId);
      if (acc) acc.balance += type === 'sale' ? grandTotal : -grandTotal;
      this.data.transactions.push({
        id: Date.now(),
        docNo: `DOC-${501 + this.data.transactions.length}`,
        date,
        type: type === 'sale' ? 'income' : 'expense',
        category: type === 'sale' ? 'فروش کالا و خدمات' : 'خرید کالا و مواد',
        desc: `${type === 'sale' ? 'دریافت وجه' : 'پرداخت وجه'} فاکتور ${number}`,
        accountId,
        contactId,
        amount: grandTotal
      });
    } else {
      const contact = this.data.contacts.find((c) => c.id === contactId);
      if (contact) contact.balance += type === 'sale' ? grandTotal : -grandTotal;
    }

    this.data.invoices.push({
      id: Date.now(),
      number,
      type,
      contactId,
      date,
      items,
      subtotal,
      discount,
      taxRate,
      grandTotal,
      paymentStatus,
      accountId,
      note
    });

    this.saveData();
    this.renderAll();
    this.closeInvoiceForm();
    this.showToast(`فاکتور ${number} ثبت شد و انبار و خزانه به‌روزرسانی شدند.`, 'success');
  },

  renderInvoices() {
    const search = (document.getElementById('invoiceSearch')?.value || '').trim().toLowerCase();
    const typeFilter = this.invoiceTypeFilter;

    const filtered = [...this.data.invoices].reverse().filter((inv) => {
      const contact = this.data.contacts.find((c) => c.id === inv.contactId);
      const contactName = contact ? contact.name.toLowerCase() : '';
      const matchesSearch = !search || inv.number.toLowerCase().includes(search) || contactName.includes(search);
      const matchesType = typeFilter === 'all' || inv.type === typeFilter;
      return matchesSearch && matchesType;
    });

    const tbody = document.getElementById('invoicesTableBody');
    if (!tbody) return;
    tbody.innerHTML = filtered.length
      ? filtered.map((inv) => {
          const contact = this.data.contacts.find((c) => c.id === inv.contactId);
          return `
            <tr>
              <td><span class="doc-code">${inv.number}</span></td>
              <td><span class="badge ${inv.type === 'sale' ? 'badge-primary' : 'badge-indigo'}">${inv.type === 'sale' ? 'فروش' : 'خرید'}</span></td>
              <td class="wrap-cell">${contact ? contact.name : 'نامشخص'}</td>
              <td>${inv.date}</td>
              <td>${this.formatNumber(inv.items.length)} قلم</td>
              <td class="num-col"><strong>${this.formatCurrencyHTML(inv.grandTotal)}</strong></td>
              <td><span class="badge ${inv.paymentStatus === 'paid' ? 'badge-success' : 'badge-warning'}">${inv.paymentStatus === 'paid' ? 'تسویه شده' : 'نسیه'}</span></td>
              <td>
                <div class="action-btns">
                  <button class="btn btn-sm btn-outline" onclick="app.openPrintInvoice(${inv.id})">مشاهده / چاپ</button>
                </div>
              </td>
            </tr>
          `;
        }).join('')
      : '<tr><td colspan="8" class="empty-state">فاکتوری با این فیلتر یافت نشد.</td></tr>';
  },

  openPrintInvoice(invoiceId) {
    const inv = this.data.invoices.find((i) => i.id === invoiceId);
    if (!inv) return;
    const contact = this.data.contacts.find((c) => c.id === inv.contactId);
    const container = document.getElementById('invoicePrintContent');
    if (!container) return;

    const s = this.data.settings || getDefaultData().settings;
    const taxAmount = Math.max(0, inv.grandTotal - Math.max(0, inv.subtotal - inv.discount));
    container.innerHTML = `
      <div class="print-invoice-box">
        <div class="print-header">
          <div>
            <h3>${s.companyName || 'فروشگاه شما'} — ${inv.type === 'sale' ? 'فاکتور فروش' : 'فاکتور خرید'}</h3>
            ${s.companyPhone ? `<span class="text-muted">تلفن: ${s.companyPhone}</span>` : ''}
            ${s.economicCode ? `<span class="text-muted" style="margin-right:10px">کد اقتصادی: ${s.economicCode}</span>` : ''}
          </div>
          <span class="badge ${inv.paymentStatus === 'paid' ? 'badge-success' : 'badge-warning'}">${inv.paymentStatus === 'paid' ? 'تسویه شده' : 'نسیه'}</span>
        </div>

        <div class="print-meta-grid">
          <div class="print-meta-item">
            <span>شماره فاکتور</span>
            <strong>${inv.number}</strong>
          </div>
          <div class="print-meta-item">
            <span>تاریخ صدور</span>
            <strong>${inv.date}</strong>
          </div>
          <div class="print-meta-item">
            <span>طرف حساب</span>
            <strong>${contact ? contact.name : '-'}</strong>
          </div>
          ${s.companyAddress ? `
            <div class="print-meta-item">
              <span>نشانی</span>
              <strong>${s.companyAddress}</strong>
            </div>
          ` : ''}
        </div>

        <!-- Desktop & Print Table -->
        <div class="table-responsive print-items-desktop">
          <table class="data-table">
            <thead>
              <tr>
                <th>ردیف</th>
                <th>شرح کالا</th>
                <th class="num-col">تعداد</th>
                <th class="num-col">مبلغ واحد</th>
                <th class="num-col">جمع کل</th>
              </tr>
            </thead>
            <tbody>
              ${inv.items.map((it, idx) => `
                <tr>
                  <td>${this.formatNumber(idx + 1)}</td>
                  <td class="wrap-cell">${it.name}</td>
                  <td class="num-col">${this.formatNumber(it.qty)}</td>
                  <td class="num-col">${this.formatCurrencyHTML(it.price)}</td>
                  <td class="num-col"><strong>${this.formatCurrencyHTML(it.qty * it.price)}</strong></td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>

        <!-- Mobile Receipt List (Zero Horizontal Scroll) -->
        <div class="print-items-mobile">
          ${inv.items.map((it, idx) => `
            <div class="print-mobile-item">
              <div class="print-mobile-item-title">${this.formatNumber(idx + 1)}. ${it.name}</div>
              <div class="print-mobile-item-row">
                <span>${this.formatNumber(it.qty)} × ${this.formatMoney(it.price)}</span>
                <strong>${this.formatCurrencyHTML(it.qty * it.price)}</strong>
              </div>
            </div>
          `).join('')}
        </div>

        <div class="print-totals">
          <div class="report-row">
            <span class="report-row-label"><span>جمع اقلام</span></span>
            <span class="report-row-val">${this.formatCurrencyHTML(inv.subtotal)}</span>
          </div>
          <div class="report-row">
            <span class="report-row-label"><span>تخفیف</span></span>
            <span class="report-row-val">${this.formatCurrencyHTML(inv.discount)}</span>
          </div>
          <div class="report-row">
            <span class="report-row-label"><span>مالیات (${this.formatNumber(inv.taxRate)}٪)</span></span>
            <span class="report-row-val">${this.formatCurrencyHTML(taxAmount)}</span>
          </div>
          <div class="report-row print-grand-row">
            <span class="report-row-label"><span>مبلغ قابل پرداخت</span></span>
            <span class="report-row-val text-success">${this.formatCurrencyHTML(inv.grandTotal)}</span>
          </div>
          ${inv.note ? `<p class="text-muted mt-10">توضیحات: ${inv.note}</p>` : ''}
          <p class="text-muted mt-10" style="text-align:center;font-size:11px;opacity:0.75;">صادر شده توسط نرم‌افزار انبارداری و حسابداری ترازپرداز</p>
        </div>
      </div>
    `;
    this.openModal('invoicePrintModal');
  },

  /* 4. Accounting */
  renderAccounting() {
    const cardsEl = document.getElementById('accountingBankCards');
    if (cardsEl) {
      cardsEl.innerHTML = this.data.accounts.map((a) => `
        <div class="stat-card">
          <div class="stat-card-top">
            <span class="stat-label">${a.name}</span>
            <div class="stat-icon icon-blue">${ICONS.wallet}</div>
          </div>
          <div class="stat-value">${this.formatCurrencyHTML(a.balance)}</div>
          <div class="stat-sub text-success">مانده لحظه‌ای</div>
        </div>
      `).join('');
    }

    const search = (document.getElementById('accountingSearch')?.value || '').trim().toLowerCase();
    const typeFilter = this.accountingTypeFilter;

    const filtered = [...this.data.transactions].reverse().filter((t) => {
      const matchesSearch = !search ||
        t.desc.toLowerCase().includes(search) ||
        t.docNo.toLowerCase().includes(search) ||
        t.category.toLowerCase().includes(search);
      const matchesType = typeFilter === 'all' || t.type === typeFilter;
      return matchesSearch && matchesType;
    });

    const tbody = document.getElementById('accountingTableBody');
    if (!tbody) return;
    tbody.innerHTML = filtered.length
      ? filtered.map((t) => {
          const acc = this.data.accounts.find((a) => a.id === t.accountId);
          return `
            <tr>
              <td><span class="doc-code">${t.docNo}</span></td>
              <td>${t.date}</td>
              <td>${t.category}</td>
              <td class="wrap-cell">${t.desc}</td>
              <td>${acc ? acc.name : '-'}</td>
              <td class="num-col text-danger">${t.type === 'expense' ? this.formatCurrencyHTML(t.amount) : '—'}</td>
              <td class="num-col text-success">${t.type === 'income' ? this.formatCurrencyHTML(t.amount) : '—'}</td>
              <td>
                <button class="btn btn-sm btn-danger-outline" onclick="app.deleteTransaction(${t.id})">حذف</button>
              </td>
            </tr>
          `;
        }).join('')
      : '<tr><td colspan="8" class="empty-state">سندی با این فیلتر یافت نشد.</td></tr>';
  },

  handleTransactionSubmit(e) {
    e.preventDefault();
    const type = document.getElementById('trxType').value;
    const category = document.getElementById('trxCategory').value;
    const amount = Number(document.getElementById('trxAmount').value);
    const accountId = document.getElementById('trxAccount').value;
    const contactId = Number(document.getElementById('trxContact').value) || null;
    const date = document.getElementById('trxDate').value.trim();
    const desc = document.getElementById('trxDesc').value.trim();

    const acc = this.data.accounts.find((a) => a.id === accountId);
    if (acc) acc.balance += type === 'income' ? amount : -amount;

    if (contactId) {
      const cnt = this.data.contacts.find((c) => c.id === contactId);
      if (cnt) cnt.balance += type === 'income' ? -amount : amount;
    }

    this.data.transactions.push({
      id: Date.now(),
      docNo: `DOC-${501 + this.data.transactions.length}`,
      date,
      type,
      category,
      desc,
      accountId,
      contactId,
      amount
    });

    this.saveData();
    this.renderAll();
    e.target.reset();
    this.closeModal('transactionModal');
    this.showToast('سند با موفقیت ثبت شد.', 'success');
  },

  async deleteTransaction(id) {
    const trx = this.data.transactions.find((t) => t.id === id);
    const ok = await this.confirmAction({
      title: 'حذف سند مالی',
      message: `آیا از حذف سند ${trx ? trx.docNo : ''} اطمینان دارید؟ مانده حساب بانکی مربوطه به‌طور خودکار اصلاح می‌شود.`,
      confirmText: 'بله، حذف سند',
      type: 'danger'
    });
    if (!ok) return;
    if (trx) {
      const acc = this.data.accounts.find((a) => a.id === trx.accountId);
      if (acc) acc.balance += trx.type === 'income' ? -trx.amount : trx.amount;
    }
    this.data.transactions = this.data.transactions.filter((t) => t.id !== id);
    this.saveData();
    this.renderAll();
    this.showToast('سند حذف شد.', 'warning');
  },

  /* 5. Contacts */
  renderContacts() {
    const search = (document.getElementById('contactSearch')?.value || '').trim().toLowerCase();
    const typeFilter = this.contactTypeFilter;

    const filtered = this.data.contacts.filter((c) => {
      const matchesSearch = !search ||
        c.name.toLowerCase().includes(search) ||
        c.phone.toLowerCase().includes(search) ||
        c.code.toLowerCase().includes(search);
      const matchesType = typeFilter === 'all' || c.type === typeFilter;
      return matchesSearch && matchesType;
    });

    const tbody = document.getElementById('contactsTableBody');
    if (!tbody) return;
    tbody.innerHTML = filtered.length
      ? filtered.map((c) => {
          const statusBadge = c.balance > 0
            ? '<span class="badge badge-warning">طلبکاریم</span>'
            : c.balance < 0
              ? '<span class="badge badge-danger">بدهکاریم</span>'
              : '<span class="badge badge-success">تسویه</span>';
          return `
            <tr>
              <td><span class="doc-code">${c.code}</span></td>
              <td class="wrap-cell">${c.name}</td>
              <td><span class="badge ${c.type === 'customer' ? 'badge-primary' : 'badge-indigo'}">${c.type === 'customer' ? 'مشتری' : 'تامین‌کننده'}</span></td>
              <td dir="ltr" style="text-align:right">${c.phone}</td>
              <td>${statusBadge}</td>
              <td class="num-col"><strong>${this.formatCurrencyHTML(Math.abs(c.balance))}</strong></td>
              <td>
                <div class="action-btns">
                  ${c.balance !== 0 ? `<button class="btn btn-sm btn-primary" onclick="app.openSettleModal(${c.id})">تسویه</button>` : ''}
                  <button class="btn btn-sm btn-danger-outline" onclick="app.deleteContact(${c.id})">حذف</button>
                </div>
              </td>
            </tr>
          `;
        }).join('')
      : '<tr><td colspan="7" class="empty-state">طرف‌حسابی یافت نشد.</td></tr>';
  },

  handleContactSubmit(e) {
    e.preventDefault();
    const name = document.getElementById('cntName').value.trim();
    const type = document.getElementById('cntType').value;
    const phone = document.getElementById('cntPhone').value.trim();
    const balance = Number(document.getElementById('cntBalance').value || 0);

    this.data.contacts.push({
      id: Date.now(),
      code: `CNT-${String(this.data.contacts.length + 1).padStart(2, '0')}`,
      name,
      type,
      phone,
      balance
    });

    this.saveData();
    this.renderAll();
    e.target.reset();
    this.closeModal('contactModal');
    this.showToast('طرف‌حساب جدید ذخیره شد.', 'success');
  },

  async deleteContact(id) {
    const cnt = this.data.contacts.find((c) => c.id === id);
    const ok = await this.confirmAction({
      title: 'حذف طرف‌حساب',
      message: `آیا از حذف «${cnt ? cnt.name : 'این طرف‌حساب'}» از فهرست مشتریان و همکاران اطمینان دارید؟`,
      confirmText: 'بله، حذف شود',
      type: 'danger'
    });
    if (!ok) return;
    this.data.contacts = this.data.contacts.filter((c) => c.id !== id);
    this.saveData();
    this.renderAll();
    this.showToast('طرف‌حساب حذف شد.', 'warning');
  },

  /* 6. Reports */
  renderReports() {
    const totalIncome = this.data.transactions.filter((t) => t.type === 'income').reduce((s, t) => s + t.amount, 0);
    const totalExpense = this.data.transactions.filter((t) => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
    const netProfit = totalIncome - totalExpense;
    const receivables = this.data.contacts.filter((c) => c.balance > 0).reduce((s, c) => s + c.balance, 0);
    const payables = this.data.contacts.filter((c) => c.balance < 0).reduce((s, c) => s + Math.abs(c.balance), 0);
    const inventoryVal = this.data.products.reduce((s, p) => s + p.stock * p.buyPrice, 0);

    const plEl = document.getElementById('profitLossSummary');
    if (plEl) {
      const isProfit = netProfit >= 0;
      plEl.innerHTML = `
        <div class="pl-hero ${isProfit ? '' : 'is-loss'}">
          <div class="pl-hero-label">
            <span>${isProfit ? 'سود خالص دوره' : 'زیان خالص دوره'}</span>
            <small>تفاضل کل درآمدها و هزینه‌های ثبت‌شده</small>
          </div>
          <div class="pl-hero-value ${isProfit ? 'text-success' : 'text-danger'}">
            ${this.formatCurrencyHTML(Math.abs(netProfit))}
          </div>
        </div>
        <div class="report-list">
          <div class="report-row">
            <div class="report-row-label">
              <span>کل درآمد و فروش</span>
              <small>ورودی‌های ثبت‌شده در خزانه</small>
            </div>
            <div class="report-row-val text-success">${this.formatCurrencyHTML(totalIncome)}</div>
          </div>
          <div class="report-row">
            <div class="report-row-label">
              <span>کل هزینه و خرید</span>
              <small>خروجی‌ها و خریدهای دوره</small>
            </div>
            <div class="report-row-val text-danger">${this.formatCurrencyHTML(totalExpense)}</div>
          </div>
          <div class="report-row">
            <div class="report-row-label">
              <span>ارزش موجودی انبار</span>
              <small>محاسبه بر اساس میانگین موزون</small>
            </div>
            <div class="report-row-val">${this.formatCurrencyHTML(inventoryVal)}</div>
          </div>
          <div class="report-row">
            <div class="report-row-label">
              <span>طلب از مشتریان</span>
              <small>مانده بدهکاران</small>
            </div>
            <div class="report-row-val">${this.formatCurrencyHTML(receivables)}</div>
          </div>
          <div class="report-row">
            <div class="report-row-label">
              <span>بدهی به تامین‌کنندگان</span>
              <small>مانده بستانکاران</small>
            </div>
            <div class="report-row-val">${this.formatCurrencyHTML(payables)}</div>
          </div>
        </div>
      `;
    }

    const catEl = document.getElementById('categoryValuationReport');
    if (catEl) {
      const byCat = {};
      this.data.products.forEach((p) => {
        byCat[p.category] = (byCat[p.category] || 0) + p.stock * p.buyPrice;
      });
      const totalVal = Object.values(byCat).reduce((s, v) => s + v, 0) || 1;
      catEl.innerHTML = Object.entries(byCat).map(([cat, val]) => {
        const pct = Math.round((val / totalVal) * 100);
        return `
          <div class="cat-val-item">
            <div class="cat-val-head">
              <span>${cat} <small class="text-muted">(${this.formatNumber(pct)}٪)</small></span>
              <strong>${this.formatCurrencyHTML(val)}</strong>
            </div>
            <div class="progress-bar-wrap">
              <div class="progress-bar-fill" style="width:${pct}%"></div>
            </div>
          </div>
        `;
      }).join('') || '<div class="empty-state">کالایی در انبار ثبت نشده است.</div>';
    }
  },

  /* Helpers */
  populateProductSelect(selectId) {
    const el = document.getElementById(selectId);
    if (!el) return;
    el.innerHTML = this.data.products.map((p) =>
      `<option value="${p.id}">${p.name} — ${p.warehouse} (موجودی: ${this.formatNumber(p.stock)} ${p.unit})</option>`
    ).join('');
  },

  populateAccountSelect(selectId) {
    const el = document.getElementById(selectId);
    if (!el) return;
    el.innerHTML = this.data.accounts.map((a) =>
      `<option value="${a.id}">${a.name}</option>`
    ).join('');
  },

  populateContactSelect(selectId, includeEmpty = false) {
    const el = document.getElementById(selectId);
    if (!el) return;
    const emptyOpt = includeEmpty ? '<option value="">بدون طرف‌حساب</option>' : '';
    el.innerHTML = emptyOpt + this.data.contacts.map((c) =>
      `<option value="${c.id}">${c.name} (${c.type === 'customer' ? 'مشتری' : 'تامین‌کننده'})</option>`
    ).join('');
  },

  /* Export / Backup / Reset */
  downloadFile(content, filename, type) {
    const blob = new Blob([content], { type });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  },

  exportBackup() {
    this.downloadFile(JSON.stringify(this.data, null, 2), 'tarazpardaz-backup.json', 'application/json');
    this.showToast('فایل پشتیبان دانلود شد.', 'success');
  },

  importBackup(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result);
        if (parsed.products && parsed.transactions) {
          this.data = parsed;
          this.saveData();
          this.renderAll();
          this.showToast('اطلاعات با موفقیت بازیابی شد.', 'success');
        } else {
          this.showToast('ساختار فایل پشتیبان معتبر نیست.', 'danger');
        }
      } catch {
        this.showToast('خطا در خواندن فایل پشتیبان.', 'danger');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  },

  exportInventoryCSV() {
    const header = 'کد کالا,نام کالا,انبار,دسته‌بندی,موجودی,واحد,میانگین خرید,قیمت فروش\n';
    const rows = this.data.products.map((p) =>
      `${p.sku},"${p.name}","${p.warehouse || 'انبار مرکزی'}","${p.category}",${p.stock},${p.unit},${p.buyPrice},${p.sellPrice}`
    ).join('\n');
    this.downloadFile('\uFEFF' + header + rows, 'inventory.csv', 'text/csv;charset=utf-8;');
    this.showToast('خروجی اکسل انبار دانلود شد.', 'success');
  },

  exportAccountingCSV() {
    const header = 'شماره سند,تاریخ,نوع,سرفصل,شرح,مبلغ\n';
    const rows = this.data.transactions.map((t) =>
      `${t.docNo},${t.date},${t.type === 'income' ? 'دریافت' : 'پرداخت'},"${t.category}","${t.desc}",${t.amount}`
    ).join('\n');
    this.downloadFile('\uFEFF' + header + rows, 'accounting.csv', 'text/csv;charset=utf-8;');
    this.showToast('خروجی اکسل حسابداری دانلود شد.', 'success');
  },

  async resetDemoData() {
    const ok = await this.confirmAction({
      title: 'بازنشانی داده‌ها',
      message: 'همه اطلاعات فعلی پاک شده و برنامه به داده‌های نمونه اولیه بازمی‌گردد. آیا مطمئن هستید؟',
      confirmText: 'بله، بازنشانی شود',
      type: 'warning'
    });
    if (!ok) return;
    this.data = getDefaultData();
    this.saveData();
    this.renderAll();
    this.showToast('داده‌ها به حالت نمونه بازنشانی شدند.', 'warning');
  }
};

document.addEventListener('DOMContentLoaded', () => app.init());
