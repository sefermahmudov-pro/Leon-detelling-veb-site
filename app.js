document.addEventListener('DOMContentLoaded', function() {
    var mobileMenuBtn = document.getElementById('mobileMenuBtn');
    var navLinks = document.getElementById('navLinks');
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', function() {
            navLinks.classList.toggle('active');
        });
    }

    var baSliders = document.querySelectorAll('.ba-slider');
    baSliders.forEach(function(slider) {
        slider.addEventListener('input', function(e) {
            var container = e.target.closest('.ba-container');
            var beforeWrapper = container.querySelector('.ba-before-wrapper');
            beforeWrapper.style.width = e.target.value + '%';
        });
    });

    var bookingDateInput = document.getElementById('bookingDate');
    if (bookingDateInput) {
        var today = new Date().toISOString().split('T')[0];
        bookingDateInput.setAttribute('min', today);
        bookingDateInput.value = today;
    }

    var carTypeInputs = document.querySelectorAll('input[name="carType"]');
    var serviceCheckboxes = document.querySelectorAll('.service-item');
    var summaryCarType = document.getElementById('summaryCarType');
    var summaryList = document.getElementById('summaryList');
    var totalPriceEl = document.getElementById('totalPrice');

    function calculateTotal() {
        var multiplier = 1;
        var carTypeName = 'Sedan / Hetçbek';
        carTypeInputs.forEach(function(input) {
            if (input.checked) {
                multiplier = parseFloat(input.value);
                carTypeName = input.getAttribute('data-name');
            }
        });
        summaryCarType.textContent = carTypeName;

        var baseTotal = 0;
        summaryList.innerHTML = '';
        var selectedCount = 0;

        serviceCheckboxes.forEach(function(box) {
            if (box.checked) {
                selectedCount++;
                var price = parseFloat(box.value);
                var title = box.getAttribute('data-title');
                var adjustedPrice = Math.round(price * multiplier);
                baseTotal += adjustedPrice;
                summaryList.innerHTML += '<li><span>' + title + '</span><strong>' + adjustedPrice + ' AZN</strong></li>';
            }
        });

        if (selectedCount === 0) {
            summaryList.innerHTML = '<li class="empty-msg">Hələ xidmət seçilməyib</li>';
        }
        totalPriceEl.textContent = baseTotal;
    }

    carTypeInputs.forEach(function(input) { input.addEventListener('change', calculateTotal); });
    serviceCheckboxes.forEach(function(box) { box.addEventListener('change', calculateTotal); });
});

function gonderWhatsApp() {
    var selectedServices = [];
    document.querySelectorAll('.service-item').forEach(function(box) {
        if (box.checked) selectedServices.push(box.getAttribute('data-title'));
    });

    if (selectedServices.length === 0) {
        alert('Zəhmət olmasa ən azı bir xidmət seçin!');
        return;
    }

    var name = document.getElementById('customerName').value.trim();
    var phone = document.getElementById('customerPhone').value.trim();
    var carModel = document.getElementById('carModel').value.trim();
    var date = document.getElementById('bookingDate').value;
    var time = document.getElementById('bookingTime').value;

    if (!name || !phone || !carModel || !date) {
        alert('Zəhmət olmasa Ad, Telefon, Avtomobil Modeli və Tarix xanalarını doldurun!');
        return;
    }

    var carType = document.getElementById('summaryCarType').textContent;
    var total = document.getElementById('totalPrice').textContent;

    var rawMessage = "LEON AUTO DETAILING - YENİ NÖVBƏ\n\n" +
                     "Müştəri: " + name + "\n" +
                     "Telefon: " + phone + "\n" +
                     "Avtomobil: " + carModel + " (" + carType + ")\n" +
                     "Tarix / Saat: " + date + " | " + time + "\n" +
                     "Xidmətlər: " + selectedServices.join(", ") + "\n" +
                     "Təxmini Məbləğ: " + total + " AZN";

    var url = "https://whatsapp.com" + encodeURIComponent(rawMessage);
    window.open(url, '_blank');
}
