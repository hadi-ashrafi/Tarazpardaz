/* ترازپرداز — تنظیمات پایه، آیکون‌ها و داده‌های اولیه */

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
