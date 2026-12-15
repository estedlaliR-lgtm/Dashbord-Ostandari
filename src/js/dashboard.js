// منطق پیشخوان: منو، تم، شمارنده‌ها، نمودار و پیام خوشامدگویی

const TZ = 'Asia/Tehran'
const THEME_KEY = 'ostandari-theme'

const faNumber = (value, digits = 0) =>
  value.toLocaleString('fa-IR', { minimumFractionDigits: digits, maximumFractionDigits: digits })

const prefersReducedMotion = () =>
  window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches

function greetingFor(date) {
  const hour = Number(
    new Intl.DateTimeFormat('en-US', { hour: 'numeric', hourCycle: 'h23', timeZone: TZ }).format(date)
  )
  if (hour < 5) return 'شب بخیر'
  if (hour < 12) return 'صبح بخیر'
  if (hour < 17) return 'روز بخیر'
  if (hour < 20) return 'عصر بخیر'
  return 'شب بخیر'
}

function persianDate(date) {
  const parts = {}
  new Intl.DateTimeFormat('fa-IR-u-ca-persian', {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: TZ
  }).formatToParts(date).forEach((p) => { parts[p.type] = p.value })
  return `${parts.weekday}، ${parts.day} ${parts.month} ${parts.year}`
}

export function dashboard() {
  return {
    // ── منو ──
    page: 0,
    menu: [
      { label: 'پیشخوان', icon: 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z' },
      { label: 'تجهیزات شبکه', icon: 'M4 5h16v6H4zM4 13h16v6H4zM8 8h.01M8 16h.01' },
      { label: 'دستگاه‌های اجرایی', icon: 'M4 21h16M6 21V5h8v16M14 10h4v11M9 9h2M9 13h2M9 17h2' },
      { label: 'درخواست‌ها', icon: 'M7 3h8l4 4v14H7zM10 12h6M10 16h6' },
      { label: 'هشدارها', icon: 'M12 4l9 16H3zM12 10v4M12 17h.01' },
      { label: 'گزارش‌ها', icon: 'M5 20V11M12 20V4M19 20v-6' },
      { label: 'تنظیمات', icon: 'M4 7h10M18 7h2M4 17h2M10 17h10M16 5v4M8 15v4' }
    ],

    // ── تم ──
    theme: 'dark',

    // ── پیام خوشامدگویی ──
    greeting: '',
    today: '',

    // ── شمارنده‌ها ──
    progress: 1,
    kpi: { devices: 128, uptime: 99.4, open: 27, alerts: 3 },

    // ── نمودار ──
    range: 0,
    sets: [
      { title: 'ترافیک شبکه در هفت روز اخیر', unit: 'درصد استفاده از ظرفیت پهنای باند در هر روز',
        labels: ['یک‌شنبه', 'دوشنبه', 'سه‌شنبه', 'چهارشنبه', 'پنج‌شنبه', 'جمعه', 'شنبه'], shorts: ['ی', 'د', 'س', 'چ', 'پ', 'ج', 'ش'], values: [62, 74, 69, 81, 55, 28, 66] },
      { title: 'ترافیک شبکه در هفت ماه اخیر', unit: 'میانگین درصد استفاده از ظرفیت پهنای باند در هر ماه',
        labels: ['خرداد', 'تیر', 'مرداد', 'شهریور', 'مهر', 'آبان', 'آذر'], shorts: ['خر', 'تی', 'مر', 'شه', 'مه', 'آب', 'آذ'], values: [48, 53, 59, 64, 78, 86, 72] }
    ],

    init() {
      try {
        const saved = localStorage.getItem(THEME_KEY)
        if (saved === 'light' || saved === 'dark') this.theme = saved
      } catch (e) { /* ذخیره‌سازی در دسترس نیست */ }
      this.applyTheme()

      const now = new Date()
      this.greeting = greetingFor(now)
      this.today = persianDate(now)

      if (!prefersReducedMotion()) {
        this.progress = 0
        let start = null
        const step = (t) => {
          if (start === null) start = t
          const x = Math.min(1, (t - start) / 2200)
          this.progress = 1 - Math.pow(1 - x, 4)
          if (x < 1) requestAnimationFrame(step)
        }
        requestAnimationFrame(step)
      }
    },

    applyTheme() {
      document.documentElement.setAttribute('data-theme', this.theme)
    },
    toggleTheme() {
      this.theme = this.theme === 'dark' ? 'light' : 'dark'
      this.applyTheme()
      try { localStorage.setItem(THEME_KEY, this.theme) } catch (e) { /* نادیده */ }
    },

    get current() { return this.sets[this.range] },
    get bars() {
      const s = this.current
      return s.values.map((v, i) => ({ label: s.labels[i], short: s.shorts[i], text: faNumber(v), height: v + '%', now: i === s.values.length - 1 }))
    },
    get devices() { return faNumber(Math.round(this.kpi.devices * this.progress)) },
    get uptime() { return faNumber(this.kpi.uptime * this.progress, 1) },
    get open() { return faNumber(Math.round(this.kpi.open * this.progress)) },
    get alerts() { return faNumber(Math.round(this.kpi.alerts * this.progress)) }
  }
}
