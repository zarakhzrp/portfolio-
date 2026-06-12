// مدیریت سایزها و سبد خرید بوتیک
let bagCount = 0;
const bagCountElement = document.getElementById('bag-count');
const addButtons = document.querySelectorAll('.quick-add-btn');
const sizeBadges = document.querySelectorAll('.size-badge');

// سیستم انتخاب سایز کاملا داینامیک
sizeBadges.forEach(badge => {
    badge.addEventListener('click', function() {
        // حذف کلاس اکتیو از بقیه دکمه‌های هم گروه
        const siblings = this.parentElement.querySelectorAll('.size-badge');
        siblings.forEach(sib => sib.classList.remove('active'));
        // اضافه کردن اکتیو به سایز کلیک شده
        this.classList.add('active');
    });
});

// دکمه اضافه کردن به سبد خرید
addButtons.forEach(button => {
    button.addEventListener('click', () => {
        bagCount++;
        bagCountElement.innerText = bagCount;
        
        // افکت انیمیشن شیک هنگام خرید
        button.innerText = 'با موفقیت اضافه شد کیف ✓';
        button.style.backgroundColor = '#c5a880';
        
        setTimeout(() => {
            button.innerText = 'افزودن به سبد';
            button.style.backgroundColor = '#111111';
        }, 1200);
    });
});