const form = document.getElementById('form');

form.addEventListener('submit', function (e) {
    e.preventDefault();

    const name = form.elements['name'].value.trim();
    const phone = form.elements['phone'].value.trim();

    if (!name) {
        alert('Будь ласка, введіть імʼя!');
        return;
    }

    if (!phone) {
        alert('Будь ласка, введіть номер телефону!');
        return;
    }

    // Якщо все ок
    alert('Форму надіслано!');

});