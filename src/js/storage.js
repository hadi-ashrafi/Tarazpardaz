/* ترازپرداز — لایه ذخیره‌سازی و خروجی فایل (آماده اتصال به API در فازهای بعدی) */

const StorageService = {
  load() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      const data = saved ? JSON.parse(saved) : getDefaultData();
      if (!Array.isArray(data.warehouses) || !data.warehouses.length) {
        data.warehouses = ['انبار مرکزی', 'انبار فروشگاه'];
      }
      data.products.forEach((p, idx) => {
        if (!p.warehouse) p.warehouse = data.warehouses[0];
        if (!p.barcode) p.barcode = `626101000${String(101 + idx).padStart(3, '0')}`;
      });
      if (!data.settings) {
        data.settings = getDefaultData().settings;
      } else if (data.settings.companyName === 'ترازپرداز') {
        data.settings.companyName = 'فروشگاه نمونه پارس';
      }
      return data;
    } catch {
      return getDefaultData();
    }
  },

  save(data) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  },

  downloadFile(content, filename, type) {
    const blob = new Blob([content], { type });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  }
};
