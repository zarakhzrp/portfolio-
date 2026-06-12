// script.js
const langSelect = document.getElementById('lang-select');
const htmlElement = document.documentElement;

langSelect.addEventListener('change', (event) => {
    const selectedLang = event.target.value;
    
    // تنظیم زبان در تگ HTML
    htmlElement.setAttribute('lang', selectedLang);
    
    // مدیریت جهت صفحه (RTL برای فارسی و عربی، LTR برای بقیه)
    if (selectedLang === 'fa' || selectedLang === 'ar') {
        htmlElement.setAttribute('dir', 'rtl');
    } else {
        htmlElement.setAttribute('dir', 'ltr');
    }
});