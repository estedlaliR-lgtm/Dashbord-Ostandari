# داشبورد استانداری مازندران (نسخه نرم و برجسته)

استک: HTML5، Tailwind CSS 4 (CLI)، Alpine.js 3، Vite 8، فونت محلی Vazirmatn. بدون CDN.

## اجرا
npm install
npm run dev      # توسعه (اول CSS را می‌سازد)
npm run build    # خروجی در dist/

## فایل‌ها
- index.html : ساختار صفحه (Semantic، RTL)
- src/css/input.css : توکن‌های رنگ، سایه‌ها، تایپوگرافی و کامپوننت‌ها (تنها فایل استایل؛ output.css خودکار ساخته می‌شود و ویرایش نمی‌شود)
- src/js/main.js : راه‌اندازی Alpine
- src/js/dashboard.js : منو، تم، شمارنده‌ها، نمودار، پیام خوشامدگویی
- src/fonts/ : Vazirmatn (محلی، مجوز OFL)

## تغییر رنگ‌ها
همه رنگ‌ها در بالای src/css/input.css (بخش :root برای تیره و [data-theme="light"] برای روشن).
پالت: #1C3541  #3A506B  #5BC0DE  #F4D6B0  #0B132B

## داده‌ها
اعداد و رویدادها نمونه‌اند. در dashboard.js (kpi و sets) و در index.html (رویدادها و شهرستان‌ها) جایگزین شوند.
