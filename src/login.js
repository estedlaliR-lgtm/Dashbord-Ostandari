import Alpine from 'alpinejs';
import './tailwind.css';
import './login.css';
import { mountLoginSlider } from './login-slider.js';

const LOGIN_WIDTH = 1448;
const LOGIN_HEIGHT = 900;
const LOGIN_SAFE_MARGIN = 24;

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

Alpine.data('loginController', () => ({
  phone: '',
  hasError: false,
  errorMessage: '',
  isValid: false,
  successMessage: '',
  clearError() {
    this.hasError = false;
    this.errorMessage = '';
    this.isValid = false;
    this.successMessage = '';
  },
  submitLogin() {
    const phone = normalizeDigits(this.phone).replace(/\s|-/g, '');
    this.phone = phone;
    if (!/^09\d{9}$/.test(phone)) {
      this.hasError = true;
      this.errorMessage = 'لطفاً شماره همراه معتبر وارد کنید.';
      return;
    }
    sessionStorage.setItem('loginPhone', phone);
    window.location.href = `/login/verify/?phone=${encodeURIComponent(phone)}`;
  },
}));

mountLoginSlider();

window.Alpine = Alpine;
Alpine.start();
