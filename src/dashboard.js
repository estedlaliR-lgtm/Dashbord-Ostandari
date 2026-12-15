const jalaliNumberParts = new Intl.DateTimeFormat('en-US-u-ca-persian-nu-latn', {
  year: 'numeric',
  month: 'numeric',
  day: 'numeric',
});

const longJalaliDate = new Intl.DateTimeFormat('fa-IR-u-ca-persian', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
  year: 'numeric',
});

const jalaliMonthLabel = new Intl.DateTimeFormat('fa-IR-u-ca-persian', {
  month: 'long',
  year: 'numeric',
});

const jalaliEventDate = new Intl.DateTimeFormat('fa-IR-u-ca-persian', {
  weekday: 'short',
  day: 'numeric',
  month: 'short',
});

const tehranHour = new Intl.DateTimeFormat('en-US', { hour: 'numeric', hourCycle: 'h23', timeZone: 'Asia/Tehran' });

function greetingFor(date) {
  const hour = Number(tehranHour.format(date));
  if (hour >= 5 && hour < 12) return 'صبح بخیر';
  if (hour >= 12 && hour < 17) return 'روز بخیر';
  if (hour >= 17 && hour < 21) return 'عصر بخیر';
  return 'شب بخیر';
}

const persianNumber = new Intl.NumberFormat('fa-IR');

function localNoon(date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate(), 12);
}

function getJalaliParts(date) {
  const values = Object.fromEntries(
    jalaliNumberParts
      .formatToParts(date)
      .filter((part) => ['year', 'month', 'day'].includes(part.type))
      .map((part) => [part.type, Number(part.value)]),
  );
  return values;
}

function jalaliDateKey(date) {
  const { year, month, day } = getJalaliParts(date);
  return `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}

function jalaliMonthStart(date) {
  const start = localNoon(date);
  const { day } = getJalaliParts(start);
  start.setDate(start.getDate() - day + 1);
  return start;
}

function jalaliMonthLength(date) {
  const start = jalaliMonthStart(date);
  const month = getJalaliParts(date);
  let length = 0;

  for (let offset = 0; offset < 32; offset += 1) {
    const current = localNoon(start);
    current.setDate(start.getDate() + offset);
    const parts = getJalaliParts(current);
    if (parts.year !== month.year || parts.month !== month.month) break;
    length += 1;
  }

  return length;
}

function addDays(date, amount) {
  const result = localNoon(date);
  result.setDate(result.getDate() + amount);
  return result;
}

function createSampleEvents(today) {
  const samples = [
    { offset: 0, title: 'جلسه هماهنگی مدیران', time: '۱۰:۳۰', kind: 'جلسه' },
    { offset: 2, title: 'مهلت بررسی درخواست‌های در انتظار', time: 'تا ساعت ۱۴:۰۰', kind: 'مهلت' },
    { offset: 5, title: 'ارائه گزارش عملکرد ماهانه', time: '۰۹:۰۰', kind: 'برنامه' },
  ];

  return samples.map((sample) => {
    const date = addDays(today, sample.offset);
    return {
      ...sample,
      dateKey: jalaliDateKey(date),
      dateLabel: jalaliEventDate.format(date),
    };
  });
}

export function registerDashboard(Alpine) {
  Alpine.data('dashboardController', () => ({
    today: null,
    todayLabel: '',
    greeting: '',
    todayDayNumber: '',
    todayKey: '',
    calendarDate: null,
    selectedDateKey: '',
    calendarCells: [],
    events: [],

    get calendarMonthLabel() {
      return jalaliMonthLabel.format(this.calendarDate || new Date());
    },

    get selectedEvents() {
      return this.events.filter((event) => event.dateKey === this.selectedDateKey);
    },

    init() {
      this.today = localNoon(new Date());
      this.todayLabel = longJalaliDate.format(this.today);
      this.greeting = greetingFor(new Date());
      this.todayDayNumber = persianNumber.format(getJalaliParts(this.today).day);
      this.todayKey = jalaliDateKey(this.today);
      this.calendarDate = localNoon(this.today);
      this.selectedDateKey = this.todayKey;
      this.events = createSampleEvents(this.today);
      this.refreshCalendar();
    },

    refreshCalendar() {
      const start = jalaliMonthStart(this.calendarDate);
      const currentMonth = getJalaliParts(this.calendarDate);
      const firstWeekday = (start.getDay() + 1) % 7;
      const cells = [];

      for (let index = 0; index < firstWeekday; index += 1) {
        cells.push({ key: `blank-${currentMonth.year}-${currentMonth.month}-${index}`, empty: true });
      }

      for (let offset = 0; offset < 32; offset += 1) {
        const date = localNoon(start);
        date.setDate(start.getDate() + offset);
        const parts = getJalaliParts(date);
        if (parts.year !== currentMonth.year || parts.month !== currentMonth.month) break;

        const key = jalaliDateKey(date);
        cells.push({
          key,
          empty: false,
          day: persianNumber.format(parts.day),
          isToday: key === this.todayKey,
          isSelected: key === this.selectedDateKey,
          hasEvent: this.events.some((event) => event.dateKey === key),
        });
      }

      this.calendarCells = cells;
    },

    selectCalendarDate(dateKey) {
      this.selectedDateKey = dateKey;
      this.refreshCalendar();
    },

    previousMonth() {
      const first = jalaliMonthStart(this.calendarDate);
      first.setDate(first.getDate() - 1);
      this.calendarDate = first;
      this.selectedDateKey = jalaliDateKey(first);
      this.refreshCalendar();
    },

    nextMonth() {
      const first = jalaliMonthStart(this.calendarDate);
      first.setDate(first.getDate() + jalaliMonthLength(this.calendarDate));
      this.calendarDate = first;
      this.selectedDateKey = jalaliDateKey(first);
      this.refreshCalendar();
    },

    navigateTo(item) {
      const appShell = document.querySelector('.app-shell');
      const sidebarState = window.Alpine && window.Alpine.$data(appShell);
      if (sidebarState && typeof sidebarState.selectItem === 'function') {
        sidebarState.selectItem(item);
      }
    },
  }));
}
