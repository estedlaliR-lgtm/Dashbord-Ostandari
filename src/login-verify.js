import Alpine from 'alpinejs';
import { completeDashboardLogin } from './auth.js';
import './tailwind.css';
import './login-base.css';
import './login-verify.css';

const toLatin = s => String(s)
  .replace(/[\u06F0-\u06F9]/g, d => String(d.charCodeAt(0) - 0x06F0))
  .replace(/[\u0660-\u0669]/g, d => String(d.charCodeAt(0) - 0x0660));

const toFa = s => String(s).replace(/[0-9]/g, d => '۰۱۲۳۴۵۶۷۸۹'[d]);

/* کد نمایشی — در نسخهٔ واقعی جای آن را بررسی سمت سرور می‌گیرد */
const DEMO_CODE = '123456';

Alpine.data('verifyApp', () => ({
  phone: '',
  digits: ['', '', '', '', '', ''],
  error: '',
  notice: '',
  checking: false,
  success: false,
  left: 90,
  ticker: null,

  init() {
    let p = '';
    try {
      p = new URLSearchParams(location.search).get('phone')
        || sessionStorage.getItem('loginPhone') || '';
    } catch (e) { /* نادیده */ }
    this.phone = /^09\d{9}$/.test(p) ? p : '';
    this.startTimer();
    if (this.phone) this.$nextTick(() => this.$refs.d0 && this.$refs.d0.focus());
  },

  /* --- زمان‌سنج ارسال مجدد --- */
  clock() {
    const m = Math.floor(this.left / 60), s = this.left % 60;
    return toFa(String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0'));
  },
  startTimer() {
    if (this.ticker) clearInterval(this.ticker);
    this.left = 90;
    this.ticker = setInterval(() => {
      if (this.left > 0) this.left--;
      else { clearInterval(this.ticker); this.ticker = null; }
    }, 1000);
  },
  stopTimer() {
    if (this.ticker) { clearInterval(this.ticker); this.ticker = null; }
  },

  /* --- ورود ارقام --- */
  onDigit(i, e) {
    let d = toLatin(e.target.value).replace(/\D/g, '');
    d = d.slice(-1);
    if (e.target.value !== d) e.target.value = d;
    this.digits[i] = d;
    if (this.error) this.error = '';
    if (d && i < 5) this.$refs['d' + (i + 1)].focus();
    if (this.digits.every(x => x)) this.submit();
  },

  onKey(i, e) {
    if (e.key === 'Backspace') {
      if (!this.digits[i] && i > 0) {
        this.digits[i - 1] = '';
        this.$refs['d' + (i - 1)].focus();
        this.$refs['d' + (i - 1)].value = '';
      }
    } else if (e.key === 'ArrowLeft' && i > 0) {
      this.$refs['d' + (i - 1)].focus();
    } else if (e.key === 'ArrowRight' && i < 5) {
      this.$refs['d' + (i + 1)].focus();
    }
  },

  onPaste(e) {
    const t = (e.clipboardData || window.clipboardData);
    if (!t) return;
    e.preventDefault();
    const d = toLatin(t.getData('text')).replace(/\D/g, '').slice(0, 6).split('');
    for (let i = 0; i < 6; i++) {
      this.digits[i] = d[i] || '';
      this.$refs['d' + i].value = d[i] || '';
    }
    if (this.error) this.error = '';
    this.$refs['d' + Math.min(d.length, 5)].focus();
    if (d.length === 6) this.submit();
  },

  /* --- بررسی کد --- */
  submit() {
    if (this.checking || this.success) return;
    const code = this.digits.join('');
    if (!this.phone) {
      this.error = 'شماره همراه پیدا نشد؛ دوباره وارد شوید.';
      return;
    }
    if (code.length < 6) {
      this.error = 'کد ۶ رقمی را کامل وارد کنید.';
      return;
    }
    this.error = '';
    this.checking = true;
    setTimeout(() => {
      this.checking = false;
      if (code === DEMO_CODE) {
        this.success = true;
        this.stopTimer();
        completeDashboardLogin();
        setTimeout(() => { window.location.href = '/dashboard/'; }, 1200);
      } else {
        this.error = 'کد واردشده نادرست است. دوباره تلاش کنید.';
        this.digits = ['', '', '', '', '', ''];
        this.$nextTick(() => {
          for (let i = 0; i < 6; i++) this.$refs['d' + i].value = '';
          this.$refs.d0.focus();
        });
      }
    }, 700);
  },

  /* --- ارسال مجدد --- */
  resend() {
    if (this.left > 0) return;
    this.digits = ['', '', '', '', '', ''];
    this.error = '';
    this.notice = 'کد جدید با موفقیت ارسال شد.';
    this.startTimer();
    this.$nextTick(() => {
      for (let i = 0; i < 6; i++) this.$refs['d' + i].value = '';
      this.$refs.d0.focus();
    });
    setTimeout(() => { this.notice = ''; }, 5000);
  }
}));

window.Alpine = Alpine;
Alpine.start();
