import Alpine from 'alpinejs';
import './tailwind.css';
import './login.css';
import { mountLoginSlider } from './login-slider.js';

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
