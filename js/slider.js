const tourImages = {
    'Карпати': [
        'img/karpaty.jpeg',
        'img/karpaty2.jpeg',
        'img/karpaty3.jpeg'
    ],
    'Париж': [
        'img/france.jpeg',
        'img/france2.jpeg',
        'img/france3.jpeg'
    ],
    'китай': [
        'img/china.jpeg',
        'img/china2.jpeg',
        'img/china3.jpeg'
    ]
};

let currentSlide = 0;
let currentTour = '';

document.addEventListener('DOMContentLoaded', function() {
    const tourLinks = document.querySelectorAll('.tour a.sale');
    const tourImages = document.querySelectorAll('.tour img');
    
    tourLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const tourName = this.textContent.trim();
            openSlider(tourName);
        });
    });

    // Add double-click functionality to tour images
    tourImages.forEach(img => {
        img.addEventListener('dblclick', function(e) {
            e.preventDefault();
            // Find the tour name from the parent tour element
            const tourElement = this.closest('.tour');
            const tourLink = tourElement.querySelector('a.sale');
            if (tourLink) {
                const tourName = tourLink.textContent.trim();
                openSlider(tourName);
            }
        });
        // Add cursor pointer style to indicate double-click capability
        img.style.cursor = 'pointer';
    });

    const sliderOverlay = document.getElementById('sliderOverlay');
    sliderOverlay.addEventListener('click', function(e) {
        if (e.target === this) {
            closeSlider();
        }
    });

    document.getElementById('prevBtn').addEventListener('click', function(e) {
        e.stopPropagation();
        previousSlide();
    });

    document.getElementById('nextBtn').addEventListener('click', function(e) {
        e.stopPropagation();
        nextSlide();
    });

    document.getElementById('closeBtn').addEventListener('click', function(e) {
        e.stopPropagation();
        closeSlider();
    });
});

function openSlider(tourName) {
    currentTour = tourName;
    currentSlide = 0;
    const sliderOverlay = document.getElementById('sliderOverlay');
    
    updateSlider('open');
    sliderOverlay.classList.add('active');
}

function closeSlider() {
    const sliderOverlay = document.getElementById('sliderOverlay');
    sliderOverlay.classList.remove('active');
    currentSlide = 0;
    currentTour = '';
}

function nextSlide() {
    const images = tourImages[currentTour];
    currentSlide = (currentSlide + 1) % images.length;
    updateSlider('next');
}

function previousSlide() {
    const images = tourImages[currentTour];
    currentSlide = (currentSlide - 1 + images.length) % images.length;
    updateSlider('prev');
}

function updateSlider(direction = 'next') {
    const images = tourImages[currentTour];
    const sliderImage = document.getElementById('sliderImage');
    const slideCounter = document.getElementById('slideCounter');
    
    sliderImage.src = images[currentSlide];
    slideCounter.textContent = `${currentSlide + 1} / ${images.length}`;
    
    void sliderImage.offsetWidth;
    
    sliderImage.classList.remove('slide-left', 'slide-right');
    
    if (direction === 'next') {
        sliderImage.classList.add('slide-left');
    } else if (direction === 'prev') {
        sliderImage.classList.add('slide-right');
    }
}
