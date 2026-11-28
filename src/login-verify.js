import Alpine from 'alpinejs';
import { completeDashboardLogin } from './auth.js';
import './tailwind.css';
import './login.css';
import { mountLoginSlider } from './login-slider.js';

const LOGIN_WIDTH = 1448;
const LOGIN_HEIGHT = 900;
const LOGIN_SAFE_MARGIN = 24;
const DEMO_VERIFICATION_CODE = '123456';

const updateLoginScale = () => {
  const viewport = window.visualViewport;
  const width = viewport?.width || document.documentElement.clientWidth || window.innerWidth;
  const height = viewport?.height || document.documentElement.clientHeight || window.innerHeight;
  const scale = Math.min(
    1,
    Math.max(0.1, (width - LOGIN_SAFE_MARGIN * 2) / LOGIN_WIDTH),
    Math.max(0.1, (height - LOGIN_SAFE_MARGIN * 2) / LOGIN_HEIGHT),
  );
  document.documentElement.style.setProperty('--login-scale', scale.toFixed(4));
};

updateLoginScale();
window.addEventListener('resize', updateLoginScale, { passive: true });
window.visualViewport?.addEventListener('resize', updateLoginScale, { passive: true });

const normalizeDigits = (value) => value
  .replace(/[۰-۹]/g, (digit) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(digit)))
  .replace(/[٠-٩]/g, (digit) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(digit)));

const getPhone = () => {
  const queryPhone = new URLSearchParams(window.location.search).get('phone');
  const phone = normalizeDigits(queryPhone || sessionStorage.getItem('loginPhone') || '').replace(/\s|-/g, '');
  if (phone) sessionStorage.setItem('loginPhone', phone);
  return phone;
};

Alpine.data('verifyController', () => ({
  phone: getPhone(),
  digits: ['', '', '', '', '', ''],
  hasError: false,
  errorMessage: '',
  isValid: false,
  successMessage: '',
  get maskedPhone() {
    if (!this.phone) return 'شماره همراه وارد نشده است';
    return `${this.phone.slice(0, 4)}****${this.phone.slice(-3)}`;
  },
  focusInput(index) {
    const input = this.$refs[`code${index}`];
    if (input) input.focus();
  },
  clearMessage() {
    this.hasError = false;
    this.errorMessage = '';
    this.isValid = false;
    this.successMessage = '';
  },
  handleInput(event, index) {
    const value = normalizeDigits(event.target.value).replace(/\D/g, '').slice(-1);
    this.digits[index] = value;
    this.clearMessage();
    if (value && index < 5) this.focusInput(index + 1);
  },
  handleKeydown(event, index) {
    if (event.key === 'Backspace' && !this.digits[index] && index > 0) {
      this.digits[index - 1] = '';
      this.focusInput(index - 1);
    } else if (event.key === 'ArrowLeft' && index > 0) {
      event.preventDefault();
      this.focusInput(index - 1);
    } else if (event.key === 'ArrowRight' && index < 5) {
      event.preventDefault();
      this.focusInput(index + 1);
    }
  },
  pasteCode(event) {
    const pasted = normalizeDigits(event.clipboardData.getData('text')).replace(/\D/g, '').slice(0, 6);
    if (!pasted) return;
    this.digits = [...pasted.padEnd(6, ' ').slice(0, 6)].map((digit) => digit.trim());
    this.clearMessage();
    this.focusInput(Math.min(pasted.length, 6) - 1);
  },
  submitCode() {
    const code = this.digits.join('');
    this.clearMessage();
    if (code !== DEMO_VERIFICATION_CODE) {
      this.hasError = true;
      this.errorMessage = 'کد تأیید واردشده صحیح نیست. لطفاً دوباره تلاش کنید.';
      return;
    }
    completeDashboardLogin();
    this.isValid = true;
    this.successMessage = 'کد تأیید شد؛ در حال ورود به داشبورد...';
    window.setTimeout(() => { window.location.href = '/dashboard/'; }, 250);
  },
}));

mountLoginSlider();

window.Alpine = Alpine;
Alpine.start();
