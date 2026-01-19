// Main JavaScript File
document.addEventListener('DOMContentLoaded', function() {
    // Mobile Menu Toggle
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (menuToggle) {
        menuToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            menuToggle.innerHTML = navMenu.classList.contains('active') 
                ? '<i class="fas fa-times"></i>' 
                : '<i class="fas fa-bars"></i>';
        });
    }
    
    // Close mobile menu when clicking outside
    document.addEventListener('click', function(event) {
        if (!event.target.closest('.nav-container') && navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
            menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
        }
    });
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                // Close mobile menu if open
                if (navMenu.classList.contains('active')) {
                    navMenu.classList.remove('active');
                    menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
                }
                
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Initialize booking system
    initBookingSystem();
    
    // Load initial data
    loadServices();
    loadArtists();
    initializeCalendar();
});

// Booking state management
let bookingState = {
    service: null,
    artist: null,
    date: null,
    time: null,
    customerDetails: {}
};

function initBookingSystem() {
    console.log('Booking system initialized');
}

function updateBookingSummary() {
    document.getElementById('summaryService').textContent = 
        bookingState.service ? bookingState.service.name : 'Not selected';
    
    document.getElementById('summaryArtist').textContent = 
        bookingState.artist ? bookingState.artist.name : 'Not selected';
    
    document.getElementById('summaryDateTime').textContent = 
        bookingState.date && bookingState.time ? 
        `${bookingState.date} at ${bookingState.time}` : 'Not selected';
    
    document.getElementById('summaryDuration').textContent = 
        bookingState.service ? `${bookingState.service.duration} minutes` : '-';
    
    document.getElementById('summaryPrice').textContent = 
        bookingState.service ? `$${bookingState.service.price.toFixed(2)}` : '$0.00';
}

// Enhanced Mobile Features
function initMobileFeatures() {
    // Prevent zoom on input focus in iOS
    document.addEventListener('touchstart', function() {}, {passive: true});
    
    // Handle viewport height on mobile
    setVH();
    window.addEventListener('resize', setVH);
    window.addEventListener('orientationchange', setVH);
    
    // Add swipe gestures for booking steps (optional)
    initSwipeGestures();
}

function setVH() {
    // Fix mobile viewport height issues
    const vh = window.innerHeight * 0.01;
    document.documentElement.style.setProperty('--vh', `${vh}px`);
}

function initSwipeGestures() {
    // Simple swipe detection for booking steps
    let touchStartX = 0;
    let touchEndX = 0;
    
    const bookingContainer = document.querySelector('.booking-container');
    
    if (!bookingContainer) return;
    
    bookingContainer.addEventListener('touchstart', e => {
        touchStartX = e.changedTouches[0].screenX;
    }, {passive: true});
    
    bookingContainer.addEventListener('touchend', e => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    }, {passive: true});
    
    function handleSwipe() {
        const swipeThreshold = 50;
        const diff = touchStartX - touchEndX;
        
        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                // Swipe left - next step
                const activeStep = document.querySelector('.booking-step.active');
                const stepNumber = parseInt(activeStep.id.replace('step', ''));
                if (stepNumber < 5) nextStep(stepNumber + 1);
            } else {
                // Swipe right - previous step
                const activeStep = document.querySelector('.booking-step.active');
                const stepNumber = parseInt(activeStep.id.replace('step', ''));
                if (stepNumber > 1) prevStep(stepNumber - 1);
            }
        }
    }
}

// Call this in your DOMContentLoaded
initMobileFeatures();