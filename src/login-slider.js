import './login-slider.css';
import networkArt from './assets/login/slider/1-network.svg';
import monitoringArt from './assets/login/slider/2-monitoring.svg';
import securityArt from './assets/login/slider/3-security.svg';

// متن و تصویر اسلایدها از همین‌جا قابل تغییر است
const SLIDES = [
  { tag: 'اتصال یکپارچه', title: 'شبکه‌ای یکپارچه،', accent: 'دولتی متصل', image: networkArt },
  { tag: 'پایش و مدیریت', title: 'پایش لحظه‌ای،', accent: 'مدیریت هوشمند', image: monitoringArt },
  { tag: 'امنیت', title: 'امنیت پایدار،', accent: 'ارتباط مطمئن', image: securityArt },
];

export function mountLoginSlider(root = document.querySelector('[data-login-slider]')) {
  if (!root) return;

  root.innerHTML = `
    ${SLIDES.map((slide) => `
      <figure class="login-slide">
        <figcaption class="login-slide-caption">
          <span class="login-slide-tag">${slide.tag}</span>
          <h2 class="login-slide-title">${slide.title} <em>${slide.accent}</em></h2>
        </figcaption>
        <div class="login-slide-art"><img src="${slide.image}" alt="" draggable="false"></div>
      </figure>`).join('')}
    <div class="login-slider-dots">
      ${SLIDES.map((slide, index) => `
        <button type="button" class="login-slider-dot" aria-label="اسلاید ${(index + 1).toLocaleString('fa-IR')}: ${slide.tag}"><span></span></button>`).join('')}
    </div>`;

  const slides = [...root.querySelectorAll('.login-slide')];
  const dots = [...root.querySelectorAll('.login-slider-dot')];
  let current = 0;

  const show = (index) => {
    current = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => {
      slide.classList.toggle('is-active', i === current);
      slide.setAttribute('aria-hidden', String(i !== current));
    });
    dots.forEach((dot, i) => {
      dot.classList.toggle('is-active', i === current);
      dot.setAttribute('aria-current', String(i === current));
    });
  };

  dots.forEach((dot, index) => dot.addEventListener('click', () => show(index)));
  // پایان نوار پیشرفتِ نقطه فعال، اسلاید بعدی را نمایش می‌دهد
  root.addEventListener('animationend', (event) => {
    if (event.animationName === 'login-slider-progress') show(current + 1);
  });

  show(0);
}
