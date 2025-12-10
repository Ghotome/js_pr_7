// Available tours from tours.html
const availableTours = ['Карпати', 'Париж', 'Китай'];

$(document).ready(function() {
    $('#search').on('keyup', function() {
        let searchValue = $(this).val();
        
        if (searchValue.length === 0) {
            $('#display').html('');
            return;
        }
        
        $.ajax({
            type: 'POST',
            url: 'handler.php',
            data: {
                search: searchValue
            },
            success: function(response) {
                $('#display').html(response);
            },
            error: function() {
                $('#display').html('<p class="error">Помилка при отриманні результатів</p>');
            }
        });
    });
});

function fill(value) {
    // Check if the selected tour is available in tours.html
    // Also check if the value is a substring of any available tour
    const matchedTour = availableTours.find(tour => 
        tour.toLowerCase().includes(value.toLowerCase())
    );
    
    if (matchedTour) {
        // Tour is available - open the registration form with the matched tour name
        if (typeof openOptions === 'function') {
            openOptions(matchedTour);
        } else {
            // If on index page, redirect to tours page and open form
            window.location.href = 'tours.html#' + matchedTour;
            // Store the tour to open after page loads
            sessionStorage.setItem('tourToOpen', matchedTour);
        }
    } else {
        // Tour is not available - show unavailable message
        showUnavailableMessage(value);
    }
    
    $('#search').val(value);
    $('#display').html('');
}

function showUnavailableMessage(tourName) {
    const messageHtml = `
        <div class="alert alert-warning alert-dismissible fade show" role="alert">
            <strong>Тур недоступний!</strong><br>
            На жаль, тур "<strong>${escapeHtml(tourName)}</strong>" наразі недоступний для бронювання.
            <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
        </div>
    `;
    
    // Show the message where the display div is
    if ($('#display').length) {
        $('#display').html(messageHtml);
    } else {
        // If on tours page, show alert
        alert(`Тур "${tourName}" наразі недоступний для бронювання.`);
    }
}

function escapeHtml(str) {
    return str.replace(/[&<>"']/g, function(m) { 
        return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]; 
    });
}

// Check if we need to open a tour form after redirecting from search
document.addEventListener('DOMContentLoaded', function() {
    const tourToOpen = sessionStorage.getItem('tourToOpen');
    if (tourToOpen && typeof openOptions === 'function') {
        openOptions(tourToOpen);
        sessionStorage.removeItem('tourToOpen');
    }
});
