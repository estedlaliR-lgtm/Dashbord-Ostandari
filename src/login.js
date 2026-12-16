import Alpine from 'alpinejs';
import './tailwind.css';
import './login-base.css';
import './login.css';

const toLatin = s => String(s)
  .replace(/[\u06F0-\u06F9]/g, d => String(d.charCodeAt(0) - 0x06F0))
  .replace(/[\u0660-\u0669]/g, d => String(d.charCodeAt(0) - 0x0660));

Alpine.data('loginApp', () => ({
  /* --- اسلایدشو --- */
  index: 0,
  timer: null,
  reduced: false,

  init() {
    this.reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!this.reduced) this.start();
    document.addEventListener('visibilitychange', () => {
      document.hidden ? this.stop() : this.start();
    });
  },
  start() {
    this.stop();
    if (this.reduced) return;
    this.timer = setInterval(() => this.next(), 6000);
  },
  stop() {
    if (this.timer) { clearInterval(this.timer); this.timer = null; }
  },
  next() { this.index = (this.index + 1) % 3; },
  go(i) { this.index = i; this.start(); },

  /* --- فرم ورود --- */
  phone: '',
  error: '',
  sending: false,

  onInput(e) {
    let d = toLatin(e.target.value).replace(/\D/g, '');
    if (/^09/.test(d)) d = d.slice(1);   // صفر اول با توجه به +98 حذف می‌شه
    d = d.slice(0, 10);
    if (e.target.value !== d) e.target.value = d;
    this.phone = d;
    if (this.error) this.error = '';
  },

  submit() {
    const d = this.phone;
    let phone = '';
    if (/^09\d{9}$/.test(d)) {
      phone = d;
    } else if (/^9\d{9}$/.test(d)) {
      phone = '0' + d;   // برای سازگاری با بک‌اند به فرمت 09… برمی‌گرده
    } else {
      this.error = 'لطفاً شماره همراه معتبر وارد کنید.';
      this.$refs.phone.focus();
      return;
    }
    this.error = '';
    this.sending = true;
    try { sessionStorage.setItem('loginPhone', phone); } catch (e) { /* نادیده */ }
    window.location.href = '/login/verify/?phone=' + encodeURIComponent(phone);
  }
}));

window.Alpine = Alpine;
Alpine.start();
