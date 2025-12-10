// Make openOptions global so it can be called from script.js
window.openOptions = openOptions;

document.addEventListener('DOMContentLoaded', function() {
    const seeButtons = document.querySelectorAll('.see-options');
    const overlay = document.getElementById('optionsFormOverlay');
    const closeBtn = document.getElementById('optionsCloseBtn');
    const title = document.getElementById('optionsTitle');
    const content = document.getElementById('optionsContent');

    seeButtons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            const tour = this.getAttribute('data-tour') || 'Tour';
            openOptions(tour);
        });
    });

    function closeOptions() {
        if (!overlay) return;
        overlay.classList.remove('active');
    }

    if (closeBtn) closeBtn.addEventListener('click', function(e) { e.stopPropagation(); closeOptions(); });

    if (overlay) {
        overlay.addEventListener('click', function(e) {
            if (e.target === overlay) closeOptions();
        });
    }

    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') closeOptions();
    });
});

function openOptions(tourName) {
    const overlay = document.getElementById('optionsFormOverlay');
    const title = document.getElementById('optionsTitle');
    const content = document.getElementById('optionsContent');
    
    if (!overlay) return;
    title.textContent = `Booking for ${tourName}`;

    const pricing = {
        'Карпати': { adult: 10, child: 7, pet: 20 },
        'Париж': { adult: 2, child: 1.5, pet: 50 },
        'Китай': { adult: 10000, child: 7000, pet: 2000 }
    };

    const p = pricing[tourName] || { adult: 0, child: 0, pet: 0 };

    // Build form HTML
    content.innerHTML = `
        <form id="bookingForm" class="p-2">
            <input type="hidden" name="tourName" value="${tourName}">
            <div class="mb-2">
                <label class="form-label">Name</label>
                <input type="text" class="form-control" name="name" required>
            </div>
            <div class="mb-2">
                <label class="form-label">Surname</label>
                <input type="text" class="form-control" name="surname" required>
            </div>
            <div class="row">
                <div class="col-md-6 mb-2">
                    <label class="form-label">From</label>
                    <input type="date" class="form-control" name="dateFrom" required>
                </div>
                <div class="col-md-6 mb-2">
                    <label class="form-label">To</label>
                    <input type="date" class="form-control" name="dateTo" required>
                </div>
            </div>
            <div class="row">
                <div class="col-md-6 mb-2">
                    <label class="form-label">Adults</label>
                    <input type="number" class="form-control" name="adults" min="0" value="1" required>
                </div>
                <div class="col-md-6 mb-2">
                    <label class="form-label">Children</label>
                    <input type="number" class="form-control" name="children" min="0" value="0">
                </div>
            </div>
            <div class="mb-2 form-check">
                <input class="form-check-input" type="checkbox" id="hasPets" name="hasPets">
                <label class="form-check-label" for="hasPets">I have pets (additional fee applies)</label>
            </div>
            <div class="mb-2">
                <label class="form-label">Email</label>
                <input type="email" class="form-control" name="email" required>
            </div>

            <div class="mb-2">
                <small class="text-muted">Prices per night — Adult: $${p.adult}, Child: $${p.child}, Pet fee: $${p.pet} (one-time)</small>
            </div>

            <div id="formError" class="text-danger mb-2" style="display:none;"></div>

            <div class="d-flex justify-content-end gap-2">
                <button type="button" id="cancelBooking" class="btn btn-secondary">Cancel</button>
                <button type="submit" class="btn btn-success">Calculate & Submit</button>
            </div>
        </form>
    `;

    const bookingForm = document.getElementById('bookingForm');
    const cancelBtn = document.getElementById('cancelBooking');

    if (cancelBtn) cancelBtn.addEventListener('click', function(e) { e.stopPropagation(); overlay.classList.remove('active'); });

    if (bookingForm) {
        bookingForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleBookingSubmit(new FormData(bookingForm), p);
        });
    }

    overlay.classList.add('active');
}

function handleBookingSubmit(formData, priceSettings) {
    const title = document.getElementById('optionsTitle');
    const content = document.getElementById('optionsContent');
    const overlay = document.getElementById('optionsFormOverlay');
    const errEl = document.getElementById('formError');
    
    if (errEl) { errEl.style.display = 'none'; errEl.textContent = ''; }

    const name = (formData.get('name') || '').trim();
    const surname = (formData.get('surname') || '').trim();
    const dateFrom = formData.get('dateFrom');
    const dateTo = formData.get('dateTo');
    const adults = parseInt(formData.get('adults') || '0', 10);
    const children = parseInt(formData.get('children') || '0', 10);
    const hasPets = formData.get('hasPets') !== null;
    const email = (formData.get('email') || '').trim();
    const tourName = formData.get('tourName') || '';

    if (!name || !surname || !dateFrom || !dateTo || !email) {
        showFormError('Please fill all required fields.');
        return;
    }

    const from = new Date(dateFrom);
    const to = new Date(dateTo);
    const msPerDay = 1000 * 60 * 60 * 24;
    const diff = Math.round((to - from) / msPerDay);
    const nights = diff;

    if (isNaN(nights) || nights <= 0) {
        showFormError('Please select a valid date range (To must be after From).');
        return;
    }

    if (isNaN(adults) || adults < 0 || isNaN(children) || children < 0) {
        showFormError('Please enter valid numbers for adults and children.');
        return;
    }

    if (!validateEmail(email)) {
        showFormError('Please enter a valid email address.');
        return;
    }

    const perNight = (adults * Number(priceSettings.adult)) + (children * Number(priceSettings.child));
    const petsFee = hasPets ? Number(priceSettings.pet) : 0;
    const total = (perNight * nights) + petsFee;

    title.textContent = 'Booking Summary';
    content.innerHTML = `
        <div>
            <p><strong>${tourName}</strong></p>
            <p>${name} ${surname}</p>
            <p>From: ${dateFrom} — To: ${dateTo} (${nights} nights)</p>
            <p>Adults: ${adults}, Children: ${children}, Pets: ${hasPets ? 'Yes' : 'No'}</p>
            <p class="fs-5 fw-bold">Total: $${Number(total).toFixed(2)}</p>
            <p class="text-success">A confirmation has been sent to <strong>${escapeHtml(email)}</strong>.</p>
            <div class="d-flex justify-content-end">
                <button id="summaryClose" class="btn btn-primary">Close</button>
            </div>
        </div>
    `;

    const summaryClose = document.getElementById('summaryClose');
    if (summaryClose) summaryClose.addEventListener('click', function(e) { e.stopPropagation(); overlay.classList.remove('active'); });
}

function showFormError(message) {
    const errEl = document.getElementById('formError');
    if (errEl) { errEl.style.display = 'block'; errEl.textContent = message; }
}

function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function escapeHtml(str) {
    return str.replace(/[&<>"']/g, function(m) { return ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[m]; });
}
