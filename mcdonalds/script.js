// سیستم مدیریت سبد خرید نمونه
let cartCount = 0;
const cartCountElement = document.getElementById('cart-count');
const addButtons = document.querySelectorAll('.add-to-cart');

addButtons.forEach(button => {
    button.addEventListener('click', () => {
        cartCount++;
        cartCountElement.innerText = cartCount;
        
        // افکت انیمیشن ساده روی دکمه بعد از کلیک
        button.innerText = 'اضافه شد! ✓';
        button.style.backgroundColor = '#ffbc0d';
        button.style.color = '#1a1a1a';
        
        setTimeout(() => {
            button.innerText = 'افزودن';
            button.style.backgroundColor = '#1a1a1a';
            button.style.color = 'white';
        }, 1000);
    });
});