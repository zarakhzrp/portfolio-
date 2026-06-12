document.getElementById('search-btn').addEventListener('click', function() {
    const query = document.querySelector('.search-box input').value;
    if(query) {
        alert('در حال جستجوی املاک در محله: ' + query);
    } else {
        alert('لطفاً نام محله را وارد کنید.');
    }
});