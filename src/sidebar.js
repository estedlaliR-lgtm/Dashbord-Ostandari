const STORAGE_KEYS = {
  openDesktop: 'standard-governorate-sidebar-open-desktop',
  openMobile: 'standard-governorate-sidebar-open-mobile',
  collapsed: 'standard-governorate-sidebar-collapsed',
  active: 'standard-governorate-sidebar-active',
};

const FLYOUT_MENUS = {
  users: {
    title: 'مدیریت کاربران',
    items: [
      { id: 'users-list', label: 'فهرست کاربران', href: '/users/list/' },
      { id: 'users-add', label: 'افزودن کاربر', href: '/users/add/' },
      { id: 'users-roles', label: 'نقش‌ها و دسترسی‌ها', href: '/users/roles/' },
    ],
  },
  units: {
    title: 'واحدهای سازمانی',
    items: [
      { id: 'units-list', label: 'فهرست واحدها', href: '/units/list/' },
      { id: 'units-chart', label: 'چارت سازمانی', href: '/units/chart/' },
      { id: 'units-add', label: 'افزودن واحد سازمانی', href: '/units/add/' },
    ],
  },
  processes: {
    title: 'مدیریت فرایندها',
    items: [
      { id: 'processes-list', label: 'فهرست فرایندها', href: '/processes/list/' },
      { id: 'processes-define', label: 'تعریف فرایند', href: '/processes/create/' },
      { id: 'processes-stages', label: 'مراحل گردش کار', href: '/processes/stages/' },
    ],
  },
};

const PAGE_META = Object.freeze({
  dashboard: {
    title: 'پیشخوان',
    summary: 'نمای کلی شاخص‌ها، برنامه‌های سازمانی و آخرین فعالیت‌ها.',
    sectionTitle: 'نمای کلی سازمان',
    sectionDescription: 'آمار، نمودار، تقویم و فعالیت‌های نمونه فقط در صفحهٔ پیشخوان نمایش داده می‌شوند.',
  },
  users: {
    title: 'مدیریت کاربران',
    summary: 'مرور کاربران سامانه و دسترسی به ابزارهای مدیریت حساب‌ها.',
    sectionTitle: 'کاربران سازمان',
    sectionDescription: 'این بخش برای فهرست کاربران، وضعیت حساب‌ها و مدیریت دسترسی هر کاربر در نظر گرفته شده است.',
  },
  'users-list': {
    title: 'فهرست کاربران',
    summary: 'جست‌وجو و مرور حساب‌های ثبت‌شده در سامانه.',
    sectionTitle: 'فهرست کاربران سازمان',
    sectionDescription: 'جدول کاربران و فیلترهای سازمانی در این صفحه قرار می‌گیرند.',
  },
  'users-add': {
    title: 'افزودن کاربر',
    summary: 'ثبت اولیهٔ حساب کاربری جدید برای کارکنان سازمان.',
    sectionTitle: 'اطلاعات کاربر جدید',
    sectionDescription: 'فرم مشخصات، واحد سازمانی و دسترسی‌های اولیه در این بخش ارائه خواهد شد.',
  },
  'users-roles': {
    title: 'نقش‌ها و دسترسی‌ها',
    summary: 'مرور نقش‌های سازمانی و سطح دسترسی کاربران.',
    sectionTitle: 'نقش‌های سامانه',
    sectionDescription: 'تعریف نقش‌ها و تنظیم دسترسی هر نقش از این صفحه انجام می‌شود.',
  },
  positions: {
    title: 'مدیریت سمت‌ها',
    summary: 'مدیریت عنوان‌های شغلی و سمت‌های تعریف‌شده در سازمان.',
    sectionTitle: 'سمت‌های سازمانی',
    sectionDescription: 'فهرست سمت‌ها، وضعیت آن‌ها و ارتباطشان با واحدهای سازمانی در این بخش نمایش داده می‌شود.',
  },
  units: {
    title: 'واحدهای سازمانی',
    summary: 'مرور ساختار اداری و ابزارهای مدیریت واحدها.',
    sectionTitle: 'ساختار واحدها',
    sectionDescription: 'فهرست و جزئیات واحدهای سازمانی از این صفحه در دسترس خواهد بود.',
  },
  'units-list': {
    title: 'فهرست واحدها',
    summary: 'مشاهدهٔ واحدها و مشخصات پایهٔ هر واحد.',
    sectionTitle: 'واحدهای ثبت‌شده',
    sectionDescription: 'فهرست واحدها، شناسه‌ها و اطلاعات مسئولان واحد در این بخش قرار می‌گیرند.',
  },
  'units-chart': {
    title: 'چارت سازمانی',
    summary: 'نمایش ارتباط سلسله‌مراتبی واحدهای سازمانی.',
    sectionTitle: 'ساختار سازمانی',
    sectionDescription: 'چارت سلسله‌مراتبی و پیوند میان واحدها در این صفحه ارائه می‌شود.',
  },
  'units-add': {
    title: 'افزودن واحد سازمانی',
    summary: 'ثبت یک واحد جدید در ساختار اداری سازمان.',
    sectionTitle: 'مشخصات واحد جدید',
    sectionDescription: 'فرم ایجاد واحد و تعیین ارتباط آن با ساختار موجود در این بخش قرار می‌گیرد.',
  },
  processes: {
    title: 'مدیریت فرایندها',
    summary: 'دسترسی به فرایندهای اداری و تنظیم گردش کار.',
    sectionTitle: 'فرایندهای سازمانی',
    sectionDescription: 'فهرست فرایندها، مرحله‌های گردش کار و وضعیت اجرای آن‌ها از این صفحه مدیریت می‌شود.',
  },
  'processes-list': {
    title: 'فهرست فرایندها',
    summary: 'مرور فرایندهای تعریف‌شده و وضعیت جاری آن‌ها.',
    sectionTitle: 'فرایندهای تعریف‌شده',
    sectionDescription: 'جست‌وجو، مشاهده و پیگیری فرایندهای سازمانی در این بخش انجام می‌شود.',
  },
  'processes-define': {
    title: 'تعریف فرایند',
    summary: 'طراحی مرحله‌ها و مسیر گردش کار یک فرایند جدید.',
    sectionTitle: 'مشخصات فرایند جدید',
    sectionDescription: 'عنوان فرایند، مراحل بررسی و مسئولیت هر مرحله در این بخش تعریف می‌شود.',
  },
  'processes-stages': {
    title: 'مراحل گردش کار',
    summary: 'مرور ترتیب مرحله‌ها و نقش‌های دخیل در گردش کار.',
    sectionTitle: 'مرحله‌های فرایند',
    sectionDescription: 'تنظیم ترتیب بررسی، ارجاع و تأیید در این صفحه انجام خواهد شد.',
  },
  approvals: {
    title: 'تأیید و بررسی درخواست‌ها',
    summary: 'پیگیری درخواست‌های نیازمند بررسی یا تصمیم‌گیری.',
    sectionTitle: 'درخواست‌های در انتظار',
    sectionDescription: 'فهرست درخواست‌ها، جزئیات پرونده و وضعیت بررسی از این بخش قابل پیگیری است.',
  },
  reports: {
    title: 'گزارش‌گیری',
    summary: 'دسترسی به گزارش‌های دوره‌ای و شاخص‌های عملکردی سازمان.',
    sectionTitle: 'گزارش‌های سازمانی',
    sectionDescription: 'انتخاب بازهٔ زمانی، نوع گزارش و خروجی‌های مدیریتی در این صفحه قرار می‌گیرد.',
  },
  'activity-log': {
    title: 'لاگ ورود، خروج و فعالیت‌ها',
    summary: 'مرور رویدادهای ثبت‌شده و فعالیت کاربران سامانه.',
    sectionTitle: 'سوابق فعالیت',
    sectionDescription: 'زمان، کاربر و نوع رخدادهای سامانه در این بخش نمایش داده می‌شود.',
  },
  settings: {
    title: 'تنظیمات',
    summary: 'مدیریت ترجیحات و تنظیمات عمومی سامانه.',
    sectionTitle: 'تنظیمات سامانه',
    sectionDescription: 'تنظیمات عمومی، اعلان‌ها و گزینه‌های نمایشی از این صفحه قابل دسترسی خواهد بود.',
  },
  support: {
    title: 'پشتیبانی',
    summary: 'راهنمای استفاده و مسیرهای دریافت پشتیبانی سامانه.',
    sectionTitle: 'راهنما و پشتیبانی',
    sectionDescription: 'اطلاعات راهنما و درخواست‌های پشتیبانی در این بخش گردآوری می‌شوند.',
  },
  logout: {
    title: 'خروج از حساب',
    summary: 'صفحهٔ نمونهٔ مربوط به خروج از حساب کاربری.',
    sectionTitle: 'پایان نشست کاربری',
    sectionDescription: 'عملیات واقعی خروج در نسخهٔ فعلی پیاده‌سازی نشده است.',
  },
});

const PAGE_IDS = new Set(Object.keys(PAGE_META));

const readBoolean = (key, fallback) => {
  try {
    const value = window.localStorage.getItem(key);
    return value === null ? fallback : value === 'true';
  } catch {
    return fallback;
  }
};

const readValue = (key, fallback) => {
  try {
    return window.localStorage.getItem(key) || fallback;
  } catch {
    return fallback;
  }
};

const saveValue = (key, value) => {
  try {
    window.localStorage.setItem(key, String(value));
  } catch {
    // The sidebar remains usable when browser storage is unavailable.
  }
};


export function registerSidebar(Alpine) {
  Alpine.data('sidebarController', () => ({
    isOpen: true,
    isCollapsed: false,
    isMobileViewport: false,
    openStorageKey: STORAGE_KEYS.openDesktop,
    activeItem: 'dashboard',
    flyoutMenus: FLYOUT_MENUS,
    openMenu: 'main',

    get currentPageMeta() {
      return PAGE_META[this.activeItem] || PAGE_META.dashboard;
    },

    init() {
      const viewportQuery = window.matchMedia('(max-width: 767px)');
      this.updateViewport(viewportQuery.matches);
      this.isCollapsed = readBoolean(STORAGE_KEYS.collapsed, false);
      this.activeItem = this.pageIdFromPath(window.location.pathname);
      this.openMenu = this.menuForPage(this.activeItem) || 'main';

      viewportQuery.addEventListener('change', (event) => this.updateViewport(event.matches));
    },

    pageIdFromPath(path) {
      const routes = { '/dashboard/':'dashboard','/users/list/':'users-list','/users/add/':'users-add','/users/roles/':'users-roles','/positions/':'positions','/units/list/':'units-list','/units/chart/':'units-chart','/units/add/':'units-add','/processes/list/':'processes-list','/processes/create/':'processes-define','/processes/stages/':'processes-stages','/requests/':'approvals','/reports/':'reports','/activity/':'activity-log','/settings/':'settings' };
      const normalized = path.endsWith('/') ? path : path + '/';
      return routes[normalized] || 'dashboard';
    },
    updateViewport(isMobile) {
      this.isMobileViewport = isMobile;
      this.openStorageKey = isMobile ? STORAGE_KEYS.openMobile : STORAGE_KEYS.openDesktop;
      this.isOpen = readBoolean(this.openStorageKey, !isMobile);
    },

    toggleSidebar() {
      this.isOpen = !this.isOpen;
      saveValue(this.openStorageKey, this.isOpen);
      if (!this.isOpen) this.closeMenu();
    },

    closeSidebar() {
      this.isOpen = false;
      saveValue(this.openStorageKey, false);
      this.closeMenu();
    },

    closeOnMobile() {
      if (this.isMobileViewport) this.closeSidebar();
    },

    toggleCollapsed() {
      this.isCollapsed = !this.isCollapsed;
      saveValue(STORAGE_KEYS.collapsed, this.isCollapsed);
      // A collapsed sidebar should show only its section icons, never a clipped submenu.
      if (this.isCollapsed) this.closeMenu();
    },

    menuForPage(item) {
      if (item === 'dashboard') return 'main';
      if (item.startsWith('users-')) return 'users';
      if (item.startsWith('units-')) return 'units';
      if (item.startsWith('processes-')) return 'processes';
      if (item === 'positions') return 'organization';
      if (['approvals', 'reports', 'activity-log'].includes(item)) return 'workflow';
      if (item === 'settings') return 'system';
      return '';
    },

    isGroupOpen(group) {
      if (this.openMenu === group) return true;
      if (group === 'organization') return ['users', 'units'].includes(this.openMenu);
      if (group === 'workflow') return this.openMenu === 'processes';
      return false;
    },

    toggleMenu(menu) {
      const valid = ['main', 'organization', 'workflow', 'system', 'users', 'units', 'processes'];
      if (!valid.includes(menu)) return;

      // Clicking any section while the sidebar is icon-only must first restore
      // the full sidebar width, then reveal that section's submenu.
      if (this.isCollapsed) {
        this.isCollapsed = false;
        saveValue(STORAGE_KEYS.collapsed, false);
        this.openMenu = menu;
        return;
      }

      this.openMenu = this.openMenu === menu ? '' : menu;
    },

    isItemActive(item) {
      return this.activeItem === item || this.activeItem.startsWith(`${item}-`);
    },

    closeMenu() {
      this.openMenu = '';
    },

    selectItem(item) {
      if (item === 'users' || item === 'units' || item === 'processes') {
        this.toggleMenu(item);
        return;
      }
      if (!PAGE_IDS.has(item)) return;
      this.activeItem = item;
      this.openMenu = this.menuForPage(item) || this.openMenu;
      this.closeOnMobile();
      const mainContent = document.querySelector('.future-content');
      if (mainContent) mainContent.scrollTop = 0;
    },
  }));
}
