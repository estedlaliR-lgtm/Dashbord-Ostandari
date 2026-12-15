const THEME_STORAGE_KEY = 'standard-governorate-dashboard-theme';
const PAGE_TITLES = {
  dashboard: 'پیشخوان',
  users: 'مدیریت کاربران',
  'users-list': 'فهرست کاربران',
  'users-add': 'افزودن کاربر',
  'users-roles': 'نقش‌ها و دسترسی‌ها',
  positions: 'مدیریت سمت‌ها',
  units: 'واحدهای سازمانی',
  'units-list': 'فهرست واحدها',
  'units-chart': 'چارت سازمانی',
  'units-add': 'افزودن واحد سازمانی',
  processes: 'مدیریت فرایندها',
  'processes-list': 'فهرست فرایندها',
  'processes-define': 'تعریف فرایند',
  'processes-stages': 'مراحل گردش کار',
  approvals: 'وضعیت درخواست‌ها',
  reports: 'گزارش‌گیری',
  'activity-log': 'سوابق فعالیت کاربران',
  settings: 'تنظیمات',
  support: 'پشتیبانی',
  logout: 'خروج از حساب',
};

const readTheme = () => {
  try {
    return window.localStorage.getItem(THEME_STORAGE_KEY) !== 'light';
  } catch {
    return true;
  }
};

const saveTheme = (theme) => {
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, theme ? 'dark' : 'light');
  } catch {
    // Theme switching still works for the current page if storage is unavailable.
  }
};

export function registerHeader(Alpine) {
  Alpine.data('headerController', () => ({
    searchQuery: '',
    isDark: true,
    pageTitle: 'پیشخوان',

    get sidebarIsOpen() {
      const shell = document.querySelector('.app-shell');
      return shell ? Alpine.$data(shell).isOpen : true;
    },

    get sidebarIsCollapsed() {
      const shell = document.querySelector('.app-shell');
      return shell ? Alpine.$data(shell).isCollapsed : false;
    },

    init() {
      this.isDark = readTheme();
      this.applyTheme();
      this.syncPageTitle();
    },

    syncPageTitle() {
      const shell = document.querySelector('.app-shell');
      const activeItem = shell ? Alpine.$data(shell).activeItem : 'dashboard';
      this.pageTitle = PAGE_TITLES[activeItem] || PAGE_TITLES.dashboard;
    },

    toggleTheme() {
      this.isDark = !this.isDark;
      this.applyTheme();
      saveTheme(this.isDark);
    },

    applyTheme() {
      document.documentElement.classList.toggle('dark', this.isDark);
      document.documentElement.classList.toggle('light', !this.isDark);
    },
  }));
}
